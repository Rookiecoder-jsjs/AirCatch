import { useNavigate } from 'react-router-dom';
import { popularDestinations, hotTags } from '../mock/data';

export function DiscoverPage() {
  const navigate = useNavigate();

  const categories = [
    { name: '海岛度假', emoji: '🏝️', color: 'bg-cyan-50 border-cyan-200' },
    { name: '城市探索', emoji: '🏙️', color: 'bg-purple-50 border-purple-200' },
    { name: '自然风光', emoji: '🏔️', color: 'bg-green-50 border-green-200' },
    { name: '历史文化', emoji: '🏯', color: 'bg-amber-50 border-amber-200' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-slate-900">发现灵感</h1>
          <p className="text-sm text-slate-500 mt-1">探索目的地，开启旅程</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">旅行主题</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={`p-6 rounded-xl border ${cat.color} text-left hover:shadow-md transition-shadow`}
              >
                <span className="text-3xl mb-2 block">{cat.emoji}</span>
                <span className="font-semibold text-slate-900">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Popular Destinations */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">热门目的地</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularDestinations.map((dest) => (
              <button
                key={dest.code}
                onClick={() =>
                  navigate(
                    `/search?from=${encodeURIComponent('上海')}&to=${encodeURIComponent(dest.city)}&date=${new Date().toISOString().split('T')[0]}`
                  )
                }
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

        {/* Hot Tags */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4">热门标签</h2>
          <div className="flex flex-wrap gap-3">
            {hotTags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => navigate(`/deals?tag=${encodeURIComponent(tag.name)}`)}
                className="px-5 py-2.5 bg-white rounded-full border border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors"
              >
                <span className="font-medium">#{tag.name}</span>
                <span className="text-slate-400 text-sm ml-2">{tag.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
