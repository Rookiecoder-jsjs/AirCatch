import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { cities } from '../../mock/data';

export function SearchForm() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(dayjs().add(7, 'day').format('YYYY-MM-DD'));
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  const fromSuggestions = cities.filter(c =>
    c.name.includes(from) || c.pinyin.includes(from.toLowerCase()) || c.code.toLowerCase().includes(from.toLowerCase())
  );

  const toSuggestions = cities.filter(c =>
    c.name.includes(to) || c.pinyin.includes(to.toLowerCase()) || c.code.toLowerCase().includes(to.toLowerCase())
  );

  const handleSearch = () => {
    if (from && to && date) {
      navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
    }
  };

  const swapCities = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div
      className="relative z-20 bg-white/10 rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto border border-white/20"
      style={{ backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* From */}
        <div className="relative">
          <label className="block text-xs text-white/80 mb-1.5 font-medium">出发城市</label>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 my-auto w-5 text-white/70 pointer-events-none flex items-center justify-center">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              </svg>
            </div>
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              onFocus={() => setShowFromSuggestions(true)}
              onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
              placeholder="城市名"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-white/20 focus:border-blue-400 focus:ring-4 focus:ring-blue-100/30 outline-none transition-all text-white placeholder:text-white/50 text-sm bg-black/10"
              style={{ backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)' }}
            />
            {showFromSuggestions && fromSuggestions.length > 0 && (
              <div
                className="absolute top-full left-0 right-0 mt-2 bg-black/10 rounded-xl shadow-2xl border border-white/10 z-50 max-h-60 overflow-auto will-change-transform"
                style={{ backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)' }}
              >
                {fromSuggestions.map((city) => (
                  <button
                    key={city.code}
                    onClick={() => {
                      setFrom(city.name);
                      setShowFromSuggestions(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-white/10 flex items-center justify-between text-sm border-b border-white/10 last:border-0"
                  >
                    <span className="text-white font-medium">{city.name}</span>
                    <span className="text-white/50 text-xs">{city.nameEn}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Swap button */}
        <div className="hidden md:flex items-end justify-center pb-1">
          <button
            onClick={swapCities}
            className="w-11 h-11 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center transition-all shadow-md hover:shadow-lg -mt-5"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>
        </div>

        {/* To */}
        <div className="relative">
          <label className="block text-xs text-white/80 mb-1.5 font-medium">到达城市</label>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 my-auto w-5 text-white/70 pointer-events-none flex items-center justify-center">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
              </svg>
            </div>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              onFocus={() => setShowToSuggestions(true)}
              onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
              placeholder="城市名"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-white/20 focus:border-blue-400 focus:ring-4 focus:ring-blue-100/30 outline-none transition-all text-white placeholder:text-white/50 text-sm bg-black/10"
              style={{ backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)' }}
            />
            {showToSuggestions && toSuggestions.length > 0 && (
              <div
                className="absolute top-full left-0 right-0 mt-2 bg-black/10 rounded-xl shadow-2xl border border-white/10 z-50 max-h-60 overflow-auto will-change-transform"
                style={{ backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)' }}
              >
                {toSuggestions.map((city) => (
                  <button
                    key={city.code}
                    onClick={() => {
                      setTo(city.name);
                      setShowToSuggestions(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-white/10 flex items-center justify-between text-sm border-b border-white/10 last:border-0"
                  >
                    <span className="text-white font-medium">{city.name}</span>
                    <span className="text-white/50 text-xs">{city.nameEn}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs text-white/80 mb-1.5 font-medium">出发日期</label>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 my-auto w-5 text-white/70 pointer-events-none flex items-center justify-center">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={dayjs().format('YYYY-MM-DD')}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-white/20 focus:border-blue-400 focus:ring-4 focus:ring-blue-100/30 outline-none transition-all text-white placeholder:text-white/50 text-sm bg-black/10"
              style={{ backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)' }}
            />
          </div>
        </div>
      </div>

      {/* Search button */}
      <div className="mt-5 flex justify-center">
        <button
          onClick={handleSearch}
          disabled={!from || !to || !date}
          className="px-12 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 btn-primary"
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            搜索航班
          </span>
        </button>
      </div>
    </div>
  );
}
