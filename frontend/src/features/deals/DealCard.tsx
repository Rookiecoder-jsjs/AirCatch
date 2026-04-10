import type { DealFlight } from '../../types';
import dayjs from 'dayjs';

interface DealCardProps {
  deal: DealFlight;
  onView?: () => void;
}

export function DealCard({ deal, onView }: DealCardProps) {
  const savePercent = Math.round((1 - deal.dealPrice / deal.originalPrice) * 100);

  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover card-shine cursor-pointer"
      onClick={onView}
    >
      {/* Header with tag */}
      <div className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-orange-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-semibold">{deal.tag}</span>
          {deal.seats_left === '少量' || deal.seats_left === '1张' || deal.seats_left === '4张' ? (
            <span className="px-2 py-0.5 bg-white/20 text-white text-xs rounded-full">
              仅剩 {deal.seats_left}
            </span>
          ) : null}
        </div>
        <svg className="w-5 h-5 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Route */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-left">
            <p className="text-2xl font-bold text-gray-900">{deal.dep_time}</p>
            <p className="text-xs text-gray-500 mt-0.5">{deal.dep_airport}</p>
          </div>

          <div className="flex-1 mx-4">
            <div className="flex items-center justify-center">
              <span className="text-xs text-gray-400">{deal.duration}</span>
            </div>
            <div className="flex items-center mt-2">
              <div className="flex-1 h-px bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 relative">
                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-orange-400 bg-white rounded-full p-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L14 8H20L15 12L17 19L12 15L7 19L9 12L4 8H10L12 2Z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">{deal.arr_time}</p>
            <p className="text-xs text-gray-500 mt-0.5">{deal.arr_airport}</p>
          </div>
        </div>

        {/* Airline */}
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
          <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <span className="text-sm text-gray-600 font-medium">{deal.airline}</span>
          <span className="text-xs text-gray-400">{deal.flight_no}</span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xs text-gray-400">¥</span>
              <span className="text-3xl font-bold text-orange-500">{deal.dealPrice}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-gray-400 line-through">¥{deal.originalPrice}</span>
              <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs font-semibold rounded">
                省{savePercent}%
              </span>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView?.();
            }}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-md hover:shadow-lg btn-accent"
          >
            抢购
          </button>
        </div>
      </div>

      {/* Expire hint */}
      <div className="px-5 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>有效期至 {dayjs(deal.expireTime).format('MM-DD HH:mm')}</span>
      </div>
    </div>
  );
}
