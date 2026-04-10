import type { Flight } from '../../types';

interface FlightCardProps {
  flight: Flight;
  onViewDetails?: (flight: Flight) => void;
}

export function FlightCard({ flight, onViewDetails }: FlightCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover card-shine">
      {/* Airline Header */}
      <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-800">{flight.airline}</span>
            <span className="text-xs text-gray-400 ml-2">{flight.flight_no}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {flight.is_shared && (
            <span className="px-2 py-0.5 bg-orange-50 text-orange-500 text-xs font-medium rounded">共享</span>
          )}
          <span className="text-xs text-gray-400">{flight.aircraft}</span>
        </div>
      </div>

      {/* Time & Route */}
      <div className="px-5 py-5">
        <div className="flex items-center justify-between">
          <div className="text-left">
            <p className="text-2xl font-bold text-gray-900">{flight.dep_time}</p>
            <p className="text-xs text-gray-500 mt-1">{flight.dep_airport}</p>
          </div>

          <div className="flex-1 mx-5">
            <div className="flex items-center justify-center">
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{flight.duration}</span>
            </div>
            <div className="flex items-center mt-2">
              <div className="flex-1 h-px bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm" />
              </div>
            </div>
            <div className="flex items-center justify-center mt-1">
              <span className="text-xs text-green-500 font-medium">{flight.punctuality}准点</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">{flight.arr_time}</p>
            <p className="text-xs text-gray-500 mt-1">{flight.arr_airport}</p>
          </div>
        </div>
      </div>

      {/* Price & Action */}
      <div className="px-5 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-baseline">
            <span className="text-lg font-bold text-orange-500">¥{flight.price}</span>
            <span className="text-xs text-gray-400 ml-1">{flight.discount}</span>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded ${
            flight.seats_left === '充足' ? 'bg-green-50 text-green-600' :
            flight.seats_left === '少量' ? 'bg-orange-50 text-orange-600' :
            'bg-red-50 text-red-600'
          }`}>
            {flight.seats_left}
          </span>
        </div>
        <button
          onClick={() => onViewDetails?.(flight)}
          className="px-6 py-2.5 rounded-lg bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition-all shadow-md hover:shadow-lg btn-primary"
        >
          查看详情
        </button>
      </div>
    </div>
  );
}
