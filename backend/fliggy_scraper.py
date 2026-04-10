"""
飞猪机票数据 API 服务
Fliggy Flight Price API Server

FastAPI 服务，给前端提供实时航班数据

依赖：
    pip install fastapi uvicorn playwright
    playwright install chromium

启动：
    python fliggy_scraper.py

API：
    GET /flights?dep=北京&arr=杭州&date=2026-04-11
"""

import asyncio
from contextlib import asynccontextmanager
from dataclasses import dataclass, asdict
from typing import List, Optional

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from playwright.async_api import async_playwright

# ============== 数据模型 ==============

@dataclass
class Flight:
    """航班信息"""
    flight_no: str = ""
    airline: str = ""
    aircraft: str = ""
    dep_time: str = ""
    arr_time: str = ""
    dep_airport: str = ""
    arr_airport: str = ""
    price: float = 0
    punctuality: str = ""
    duration: str = ""
    discount: str = ""
    seats_left: str = ""
    is_shared: bool = False

    def to_dict(self) -> dict:
        return asdict(self)


# ============== 城市代码映射 ==============

CITY_CODES = {
    "北京": "BJS", "上海": "SHA", "杭州": "HGH", "西安": "SIA",
    "成都": "CTU", "广州": "CAN", "深圳": "SZX", "重庆": "CKG",
    "南京": "NJH", "武汉": "WUH", "厦门": "XMN", "青岛": "TAO",
    "长沙": "CSX", "昆明": "KMG", "大连": "DLC", "天津": "TSN",
    "沈阳": "SHE", "哈尔滨": "HRB", "宁波": "NGB", "福州": "FOC",
    "济南": "TNA", "郑州": "CGO", "南昌": "KHN", "太原": "TYN",
    "长春": "CGQ", "兰州": "LHW", "乌鲁木齐": "URC", "三亚": "SYX",
    "海口": "HAK", "桂林": "KWL", "丽江": "LJG", "贵阳": "KWE",
}


# ============== 爬虫逻辑 ==============

async def parse_flights(page) -> List[Flight]:
    """从页面解析航班数据"""
    await page.wait_for_selector("text=选择航班", timeout=30000)
    await page.wait_for_timeout(2000)

    result = await page.evaluate("""
        () => {
            const lines = document.body.innerText.split('\\n').map(l => l.trim()).filter(l => l);
            const airlinePattern = /^(东航|南航|国航|厦航|川航|山航|深航|长龙|吉祥|上航|昆航|天航|奥凯)([A-Z]{2}\\d{3,4})/;
            const flights = [];

            for (let i = 0; i < lines.length; i++) {
                const match = lines[i].match(airlinePattern);
                if (match) {
                    const airline = match[1];
                    const flightNo = match[2];
                    const context = lines.slice(Math.max(0, i-5), Math.min(lines.length, i+20)).join('\\n');

                    const times = context.match(/\\d{2}:\\d{2}/g) || [];
                    const airports = context.match(/(大兴|首都|萧山|浦东|虹桥|白云|宝安)[^\\s]*?(国际机场|T\\d)/g) || [];
                    const priceMatch = context.match(/¥(\\d+)/);
                    const discountMatch = context.match(/(\\d+\\.\\d+折)/);
                    const punctMatch = context.match(/(\\d+\\.\\d+%)/);
                    const durMatch = context.match(/(约\\d+(?:\\.\\d+)?小时)/);
                    const aircraftMatch = context.match(/(320NEO|321|320|737|330|319|C919|380|350|343)/);

                    let seatsLeft = '';
                    if (context.includes('少量')) seatsLeft = '少量';
                    else if (context.includes('1张')) seatsLeft = '1张';
                    else if (context.includes('4张')) seatsLeft = '4张';
                    else if (context.includes('立即预订')) seatsLeft = '充足';

                    const price = priceMatch ? parseInt(priceMatch[1]) : 0;

                    if (price > 0) {
                        flights.push({
                            airline,
                            flight_no: flightNo,
                            dep_time: times[0] || '',
                            arr_time: times[1] || '',
                            dep_airport: airports[0] || '',
                            arr_airport: airports[1] || '',
                            price,
                            discount: discountMatch ? discountMatch[1] : '',
                            punctuality: punctMatch ? punctMatch[1] : '',
                            duration: durMatch ? durMatch[1] : '',
                            aircraft: aircraftMatch ? aircraftMatch[1] : '',
                            seats_left: seatsLeft,
                            is_shared: context.includes('共享')
                        });
                    }
                }
            }

            // 去重
            const seen = new Set();
            return flights.filter(f => {
                const key = f.flight_no + '_' + f.dep_time + '_' + f.arr_time;
                if (seen.has(key)) return false;
                seen.add(key);
                return true;
            });
        }
    """)

    return [Flight(**f) for f in result]


# ============== 全局浏览器实例 ==============

class BrowserPool:
    """浏览器连接池"""
    def __init__(self):
        self.playwright = None
        self.browser = None

    async def start(self):
        self.playwright = await async_playwright().start()
        self.browser = await self.playwright.chromium.launch(headless=True)

    async def get_page(self):
        return await self.browser.new_page(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        )

    async def close(self):
        if self.browser:
            await self.browser.close()
        if self.playwright:
            await self.playwright.stop()


browser_pool: Optional[BrowserPool] = None


async def get_browser() -> BrowserPool:
    global browser_pool
    if browser_pool is None:
        browser_pool = BrowserPool()
        await browser_pool.start()
    return browser_pool


# ============== FastAPI 应用 ==============

@asynccontextmanager
async def lifespan(app: FastAPI):
    # 启动时初始化浏览器
    await get_browser()
    yield
    # 关闭时清理
    global browser_pool
    if browser_pool:
        await browser_pool.close()
        browser_pool = None


app = FastAPI(
    title="飞猪机票数据API",
    description="提供实时航班数据查询",
    version="1.0.0",
    lifespan=lifespan
)

# CORS 允许前端跨域访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """健康检查"""
    return {"status": "ok", "service": "fliggy-flight-api"}


@app.get("/flights")
async def get_flights(
    dep: str = Query(..., description="出发城市，如：北京"),
    arr: str = Query(..., description="到达城市，如：杭州"),
    date: str = Query(..., description="出发日期，如：2026-04-11")
):
    """
    获取航班数据

    参数：
        dep: 出发城市
        arr: 到达城市
        date: 出发日期 (YYYY-MM-DD)

    返回：
        航班列表，按价格升序排列
    """
    dep_code = CITY_CODES.get(dep, dep)
    arr_code = CITY_CODES.get(arr, arr)

    pool = await get_browser()
    page = await pool.get_page()

    try:
        url = f"https://sjipiao.fliggy.com/flight_search_result.htm?tripType=0&depCity={dep_code}&arrCity={arr_code}&depDate={date}"
        await page.goto(url, wait_until="networkidle", timeout=60000)

        flights = await parse_flights(page)
        flights.sort(key=lambda x: x.price)

        return {
            "code": 0,
            "message": "success",
            "data": {
                "depCity": dep,
                "arrCity": arr,
                "depDate": date,
                "total": len(flights),
                "flights": [f.to_dict() for f in flights]
            }
        }
    except Exception as e:
        return {
            "code": 1,
            "message": str(e),
            "data": None
        }
    finally:
        await page.close()


@app.get("/cities")
async def get_cities():
    """获取支持的城市列表"""
    return {
        "code": 0,
        "message": "success",
        "data": list(CITY_CODES.keys())
    }


# ============== 启动 ==============

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
