import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import dayjs from 'dayjs';

interface DayPrice {
  date: string;
  price: number;
  level: 'low' | 'medium' | 'high';
}

export function DateRecommendPage() {
  const [searchParams] = useSearchParams();
  const from = searchParams.get('from') || '北京';
  const to = searchParams.get('to') || '上海';

  const [currentMonth, setCurrentMonth] = useState(dayjs());

  // Generate mock price data for the month
  const monthData = useMemo(() => {
    const daysInMonth = currentMonth.daysInMonth();
    const data: DayPrice[] = [];

    for (let i = 1; i <= daysInMonth; i++) {
      const date = currentMonth.date(i);
      const dayOfWeek = date.day();

      // Mock price: weekends higher, weekdays lower
      let basePrice = 400;
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        basePrice = 550; // Weekend
      }
      // Add some randomness
      const randomFactor = 0.8 + Math.random() * 0.4;
      const price = Math.round(basePrice * randomFactor);

      let level: 'low' | 'medium' | 'high';
      if (price < 450) level = 'low';
      else if (price < 550) level = 'medium';
      else level = 'high';

      data.push({
        date: date.format('YYYY-MM-DD'),
        price,
        level,
      });
    }

    return data;
  }, [currentMonth]);

  const stats = useMemo(() => {
    const prices = monthData.map((d) => d.price);
    const lowDays = monthData.filter((d) => d.level === 'low');
    const bestDay = lowDays.length > 0 ? lowDays.reduce((a, b) => (a.price < b.price ? a : b)) : null;

    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
      avg: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
      lowDaysCount: lowDays.length,
      bestDay,
    };
  }, [monthData]);

  const getColorClass = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-500';
      case 'medium':
        return 'bg-yellow-400';
      case 'high':
        return 'bg-red-500';
      default:
        return 'bg-slate-200';
    }
  };

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const firstDayOfMonth = currentMonth.date(1).day();
  const paddingDays = Array(firstDayOfMonth).fill(null);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-slate-900">出行日期推荐</h1>
          <p className="text-sm text-slate-500 mt-1">
            {from} → {to} 的低价日期推荐
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500 mb-1">最低价</p>
            <p className="text-2xl font-bold text-green-600">¥{stats.min}</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500 mb-1">均价</p>
            <p className="text-2xl font-bold text-slate-600">¥{stats.avg}</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500 mb-1">低价日</p>
            <p className="text-2xl font-bold text-blue-600">{stats.lowDaysCount}天</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500 mb-1">最划算日期</p>
            <p className="text-lg font-bold text-orange-600">
              {stats.bestDay ? dayjs(stats.bestDay.date).format('MM/DD') : '-'}
            </p>
          </div>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(currentMonth.subtract(1, 'month'))}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h2 className="text-xl font-bold text-slate-900">
              {currentMonth.format('YYYY年 MM月')}
            </h2>
            <button
              onClick={() => setCurrentMonth(currentMonth.add(1, 'month'))}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Week days header */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map((day, i) => (
              <div
                key={day}
                className={`text-center text-sm font-medium py-2 ${
                  i === 0 || i === 6 ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-2">
            {paddingDays.map((_, i) => (
              <div key={`pad-${i}`} className="aspect-square" />
            ))}
            {monthData.map((day) => {
              const isToday = day.date === dayjs().format('YYYY-MM-DD');
              const isWeekend = [0, 6].includes(dayjs(day.date).day());

              return (
                <div
                  key={day.date}
                  className={`aspect-square rounded-lg p-2 flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform ${
                    isToday ? 'ring-2 ring-blue-500' : ''
                  } ${getColorClass(day.level)}`}
                  title={`${dayjs(day.date).format('MM/DD')} ¥${day.price}`}
                >
                  <span className={`text-sm font-medium ${isWeekend ? 'text-white' : 'text-slate-700'}`}>
                    {dayjs(day.date).date()}
                  </span>
                  <span className={`text-xs ${isWeekend ? 'text-white/80' : 'text-slate-500'}`}>
                    ¥{day.price}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500"></div>
              <span className="text-sm text-slate-600">低价 (&lt;¥450)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-400"></div>
              <span className="text-sm text-slate-600">中价 (¥450-550)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-500"></div>
              <span className="text-sm text-slate-600">高价 (&gt;¥550)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
