import type { FlightSearchResult, Flight, PlatformPrice, RefundRule, FeeItem, PricePoint } from '../types';
import { mockFlights, mockPriceHistory } from '../mock/data';

const API_BASE = 'http://localhost:8000';

// Search flights from Fliggy API
export async function searchFlights(
  dep: string,
  arr: string,
  date: string
): Promise<FlightSearchResult['data']> {
  try {
    const response = await fetch(
      `${API_BASE}/flights?dep=${encodeURIComponent(dep)}&arr=${encodeURIComponent(arr)}&date=${date}`
    );
    const result: FlightSearchResult = await response.json();
    if (result.code === 0) {
      return result.data;
    }
    throw new Error(result.message);
  } catch (error) {
    console.warn('Fliggy API unavailable, using mock data:', error);
    // Fallback to mock data
    return {
      depCity: dep,
      arrCity: arr,
      depDate: date,
      total: mockFlights.length,
      flights: mockFlights,
    };
  }
}

// Get available cities
export async function getCities(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE}/cities`);
    const result = await response.json();
    if (result.code === 0) {
      return result.data;
    }
    throw new Error(result.message);
  } catch (error) {
    console.warn('Cities API unavailable, using local data');
    return ['北京', '上海', '杭州', '西安', '成都', '广州', '深圳', '重庆', '南京', '武汉', '厦门', '青岛', '长沙', '昆明', '大连'];
  }
}

// Get platform prices for comparison (mock)
export function getPlatformPrices(flight: Flight): PlatformPrice[] {
  const basePrice = flight.price;
  return [
    {
      platform: '去哪儿',
      platformCode: 'qunar',
      price: Math.round(basePrice * 0.95),
      currency: 'CNY',
      cabin: '经济舱',
      available: true,
      url: 'https://www.qunar.com',
      tag: basePrice * 0.95 < basePrice ? '最低价' : undefined,
    },
    {
      platform: '携程',
      platformCode: 'ctrip',
      price: basePrice,
      currency: 'CNY',
      cabin: '经济舱',
      available: true,
      url: 'https://www.ctrip.com',
    },
    {
      platform: '飞猪',
      platformCode: 'fliggy',
      price: Math.round(basePrice * 0.98),
      currency: 'CNY',
      cabin: '经济舱',
      available: true,
      url: 'https://www.fliggy.com',
    },
    {
      platform: '同程',
      platformCode: 'ly',
      price: Math.round(basePrice * 1.02),
      currency: 'CNY',
      cabin: '经济舱',
      available: true,
      url: 'https://www.ly.com',
    },
    {
      platform: '国航直营',
      platformCode: 'airchina',
      price: basePrice,
      currency: 'CNY',
      cabin: '经济舱',
      available: true,
      url: 'https://www.airchina.com.cn',
    },
  ].sort((a, b) => a.price - b.price);
}

// Get refund rules (mock based on price)
export function getRefundRules(flight: Flight): RefundRule {
  if (flight.price < 400) {
    return {
      type: '不可退',
      conditions: [
        '不可退票',
        '不可改期',
        '可改乘客姓名（航班起飞前2小时，收取100元手续费）',
      ],
    };
  } else if (flight.price < 800) {
    return {
      type: '扣手续费退',
      refundFee: 100,
      changeFee: 50,
      conditions: [
        '退票收取100元手续费',
        '改期收取50元手续费',
        '可改乘客姓名（航班起飞前2小时，收取100元手续费）',
      ],
    };
  } else {
    return {
      type: '免费退',
      changeFee: 0,
      conditions: [
        '免费退票',
        '免费改期（同等舱位）',
        '可改乘客姓名',
      ],
    }
  }
}

// Get additional fees (mock)
export function getAdditionalFees(_flight: Flight): FeeItem[] {
  return [
    {
      name: '基建燃油费',
      description: '机场建设费和燃油附加税',
      amount: 50,
    },
    {
      name: '行李额度',
      description: '经济舱免费7kg手提行李',
      amount: 0,
    },
    {
      name: '托运行李',
      description: '无免费托运额度，如需托运请在值机时购买',
      amount: 200,
    },
    {
      name: '选座',
      description: '系统随机分配座位，自选座位50元起',
      amount: 50,
    },
  ];
}

// Get price history (mock)
export function getPriceHistory(_flightId: string): PricePoint[] {
  return mockPriceHistory;
}

// Get price stats
export function getPriceStats(history: PricePoint[]) {
  const prices = history.map(p => p.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
    avg: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    current: prices[prices.length - 1],
    trend: prices[prices.length - 1] < prices[prices.length - 2] ? 'down' : 'up',
  };
}
