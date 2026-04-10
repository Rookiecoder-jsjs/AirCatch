import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FlightCard } from '../features/search/FlightCard';
import { SearchForm } from '../features/search/SearchForm';
import { searchFlights } from '../services/api';
import type { Flight } from '../types';

const platforms = [
  { id: 'meituan', name: '美团', logo: '/美团.png' },
  { id: 'ctrip', name: '携程', logo: '/携程.png' },
  { id: 'qunar', name: '去哪儿', logo: '/去哪.png' },
  { id: 'fliggy', name: '飞猪', logo: '/飞猪.png' },
  { id: 'zhixing', name: '智行', logo: '/智行.png' },
];

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePlatform, setActivePlatform] = useState('all');

  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const date = searchParams.get('date') || '';

  useEffect(() => {
    if (from && to && date) {
      setLoading(true);
      setError(null);
      searchFlights(from, to, date)
        .then((result) => {
          setFlights(result.flights);
        })
        .catch((err) => {
          setError(err.message || '搜索失败，请稍后重试');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [from, to, date]);

  // Generate platform-specific flights with slight price variations
  const getPlatformFlights = (platformId: string) => {
    const multipliers: Record<string, number> = {
      fliggy: 1.0,
      ctrip: 1.02,
      qunar: 0.98,
      meituan: 0.99,
      zhixing: 1.01,
    };
    return flights.map((flight) => ({
      ...flight,
      price: Math.round(flight.price * (multipliers[platformId] || 1)),
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Search Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <SearchForm />
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 animate-pulse">
                <div className="flex justify-between mb-4">
                  <div className="h-8 w-32 bg-slate-200 rounded"></div>
                  <div className="h-6 w-20 bg-slate-200 rounded"></div>
                </div>
                <div className="flex justify-between mb-4">
                  <div className="h-12 w-24 bg-slate-200 rounded"></div>
                  <div className="h-12 flex-1 mx-8 bg-slate-200 rounded"></div>
                  <div className="h-12 w-24 bg-slate-200 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="h-10 w-32 bg-slate-200 rounded"></div>
                  <div className="h-10 w-24 bg-slate-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-red-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-red-500 text-lg">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100"
            >
              重试
            </button>
          </div>
        ) : flights.length === 0 && from && to ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-slate-500 text-lg">未找到相关航班</p>
            <p className="text-slate-400 text-sm mt-1">试试其他日期或目的地</p>
          </div>
        ) : !from || !to ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-slate-500 text-lg">输入出发地和目的地开始搜索</p>
          </div>
        ) : (
          <>
            {/* Platform Tabs */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 mr-4">
                  {from} → {to}
                </h2>
                {/* Platform filter tabs */}
                <div className="flex gap-1 bg-slate-100 p-1 rounded-lg overflow-x-auto">
                  <button
                    onClick={() => setActivePlatform('all')}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                      activePlatform === 'all'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    全部
                  </button>
                  {platforms.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setActivePlatform(p.id)}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
                        activePlatform === p.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain" />
                      <span>{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => navigate(`/date-recommend?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors"
              >
                查看低价日期
              </button>
            </div>

            <p className="text-sm text-slate-500 mb-6">
              {date} · 共找到 {flights.length} 个航班
            </p>

            {/* All Platforms */}
            {activePlatform === 'all' ? (
              <div className="grid grid-cols-5 gap-4 overflow-x-auto pb-4">
                {platforms.map((platform) => (
                  <div key={platform.id} className="space-y-4">
                    {/* Platform Header */}
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-200">
                      <img src={platform.logo} alt={platform.name} className="w-6 h-6 object-contain" />
                      <span className="font-semibold text-slate-700">{platform.name}</span>
                      <span className="ml-auto text-sm text-slate-500">
                        {getPlatformFlights(platform.id).length} 个航班
                      </span>
                    </div>
                    {getPlatformFlights(platform.id).slice(0, 2).map((flight, index) => (
                      <div
                        key={`${platform.id}-${flight.flight_no}-${index}`}
                        className="animate-fade-in"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <FlightCard
                          flight={flight}
                          onViewDetails={(f) => navigate(`/flight/${f.flight_no}`, { state: { flight: f } })}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {getPlatformFlights(activePlatform).map((flight, index) => (
                  <div
                    key={`${flight.flight_no}-${index}`}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <FlightCard
                      flight={flight}
                      onViewDetails={(f) => navigate(`/flight/${f.flight_no}`, { state: { flight: f } })}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
