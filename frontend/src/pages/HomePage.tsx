import { useNavigate } from 'react-router-dom';
import { SearchForm } from '../features/search/SearchForm';
import { DealsGrid } from '../features/deals/DealsGrid';
import { popularDestinations, hotTags, mockDeals } from '../mock/data';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-visible py-20 px-4">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/生成16_9客机起飞图.webp')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        {/* Blue tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-transparent to-transparent" />
        {/* Background decorations */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute top-20 -left-20 w-60 h-60 bg-white/5 rounded-full blur-2xl animate-float pointer-events-none" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-orange-400/20 rounded-full blur-2xl animate-float pointer-events-none" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-10 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/20 rounded-full text-white/90 text-sm mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              实时更新全网特价机票
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
              发现更多
              <span className="block bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                特价机票
              </span>
            </h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
              聚合全网航班数据，智能分析价格走势，让你不错过任何一次出行机会
            </p>
          </div>

          <div className="relative z-30 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <SearchForm />
          </div>

          {/* Quick stats */}
          <div className="flex justify-center gap-8 mt-10 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">10,000+</p>
              <p className="text-blue-200 text-sm">特价航线</p>
            </div>
            <div className="w-px bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white">50+</p>
              <p className="text-blue-200 text-sm">合作航司</p>
            </div>
            <div className="w-px bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white">5</p>
              <p className="text-blue-200 text-sm">大平台</p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Themes */}
      <section className="py-10 px-4 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-blue-500 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900">旅行主题</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-children">
            {[
              { name: '海岛度假', icon: '🌴', color: 'from-cyan-400 to-blue-500' },
              { name: '城市探索', icon: '🏙️', color: 'from-purple-400 to-pink-500' },
              { name: '自然风光', icon: '🏔️', color: 'from-green-400 to-emerald-500' },
              { name: '历史文化', icon: '🏯', color: 'from-amber-400 to-orange-500' },
            ].map((cat) => (
              <button
                key={cat.name}
                onClick={() => navigate(`/deals?tag=${encodeURIComponent(cat.name)}`)}
                className="group relative overflow-hidden rounded-xl p-6 text-left bg-white shadow-sm border border-gray-100 card-hover card-shine"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative z-10">
                  <span className="text-4xl mb-3 block">{cat.icon}</span>
                  <span className="font-semibold text-gray-900">{cat.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Tags */}
      <section className="py-10 px-4 bg-gray-50/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-blue-500 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900">发现灵感</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {hotTags.map((tag, index) => (
              <button
                key={tag.id}
                onClick={() => navigate(`/deals?tag=${encodeURIComponent(tag.name)}`)}
                className="px-5 py-2.5 bg-white rounded-full border border-gray-200 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:border-orange-200 hover:text-orange-600 transition-all shadow-sm"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="mr-1">#</span>{tag.name}
                <span className="ml-2 text-xs text-gray-400">{tag.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">热门目的地</h2>
              <p className="text-gray-500 mt-1">发现最受欢迎的旅行目的地</p>
            </div>
            <button
              onClick={() => navigate('/discover')}
              className="px-5 py-2 rounded-lg text-blue-600 text-sm font-medium hover:bg-blue-50 transition-colors"
            >
              查看全部
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-children">
            {popularDestinations.map((dest) => (
              <button
                key={dest.code}
                onClick={() => navigate(`/search?from=${encodeURIComponent('上海')}&to=${encodeURIComponent(dest.city)}&date=${new Date().toISOString().split('T')[0]}`)}
                className="group relative overflow-hidden rounded-xl aspect-[4/3] card-hover"
              >
                <img
                  src={`/${dest.city}.webp`}
                  alt={dest.city}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <p className="text-white font-bold text-lg">{dest.city}</p>
                  <p className="text-white/80 text-sm">{dest.tag}</p>
                  <p className="text-white font-semibold mt-1">
                    ¥{dest.price}
                    <span className="text-white/60 text-sm font-normal ml-1">起</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Deals */}
      <section className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-7 bg-gradient-to-b from-orange-500 to-red-500 rounded-full" />
                <h2 className="text-2xl font-bold text-gray-900">今日特价</h2>
                <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-medium rounded-full animate-pulse-slow">
                  限时
                </span>
              </div>
              <p className="text-gray-500 mt-1">实时更新，抢完即止</p>
            </div>
            <button
              onClick={() => navigate('/deals')}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-md hover:shadow-lg btn-accent"
            >
              查看全部特价
            </button>
          </div>

          <DealsGrid deals={mockDeals.slice(0, 4)} onViewDeal={(deal) => navigate(`/flight/${deal.flight_no}`)} />
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">为什么选择我们</h2>
            <p className="text-gray-500 max-w-md mx-auto">我们提供最全面的机票比价服务，让你轻松找到最优选择</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center card-hover">
              <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">全网聚合</h3>
              <p className="text-sm text-gray-500">一个平台查看去哪儿、携程、飞猪等多家平台价格</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center card-hover">
              <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">价格走势</h3>
              <p className="text-sm text-gray-500">查看30天/60天历史价格，判断是否入手时机</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center card-hover">
              <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">价格监控</h3>
              <p className="text-sm text-gray-500">设置心理价位，降价时第一时间通知你</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            准备好开启你的旅程了吗？
          </h2>
          <p className="text-blue-100 mb-8">
            立即搜索，发现更多特价机票
          </p>
          <button
            onClick={() => navigate('/search')}
            className="px-8 py-3.5 rounded-xl bg-white text-blue-600 font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl btn-primary"
          >
            开始搜索
          </button>
        </div>
      </section>
    </div>
  );
}
