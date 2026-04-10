import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PriceChart } from '../features/price-history/PriceChart';
import { getPlatformPrices, getRefundRules, getAdditionalFees, getPriceHistory } from '../services/api';
import type { Flight } from '../types';

export function FlightDetailPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const flight = (location.state?.flight || location.state?.deal) as Flight | undefined;

  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  if (!flight) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500 text-lg mb-4">未找到航班信息</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const platformPrices = getPlatformPrices(flight);
  const refundRules = getRefundRules(flight);
  const additionalFees = getAdditionalFees(flight);
  const priceHistory = getPriceHistory(flight.flight_no);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </button>

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-slate-900">
                  {flight.dep_airport} → {flight.arr_airport}
                </h1>
                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-sm rounded-lg font-medium">
                  {flight.airline} {flight.flight_no}
                </span>
              </div>
              <p className="text-slate-500">
                {flight.dep_time} - {flight.arr_time} · {flight.duration}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-baseline gap-1">
                <span className="text-sm text-slate-500">¥</span>
                <span className="text-3xl font-bold text-orange-500">{flight.price}</span>
              </div>
              <p className="text-xs text-slate-400">{flight.discount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Platform Comparison */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">多平台价格对比</h2>
              <div className="space-y-3">
                {platformPrices.map((platform, index) => (
                  <div
                    key={platform.platformCode}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${
                      selectedPlatform === platform.platformCode
                        ? 'border-blue-500 bg-blue-50'
                        : index === 0
                        ? 'border-green-200 bg-green-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => setSelectedPlatform(platform.platformCode)}
                  >
                    <div className="flex items-center gap-3">
                      {index === 0 && (
                        <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-medium rounded">
                          最低
                        </span>
                      )}
                      <div>
                        <p className="font-medium text-slate-900">{platform.platform}</p>
                        <p className="text-sm text-slate-500">{platform.cabin}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-slate-900">¥{platform.price}</p>
                        {platform.tag && (
                          <p className="text-xs text-green-600">{platform.tag}</p>
                        )}
                      </div>
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
                      >
                        去购买
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">退改规则</h2>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    refundRules.type === '不可退'
                      ? 'bg-red-50 text-red-600'
                      : refundRules.type === '免费退'
                      ? 'bg-green-50 text-green-600'
                      : 'bg-yellow-50 text-yellow-600'
                  }`}
                >
                  {refundRules.type}
                </span>
                {refundRules.refundFee && (
                  <span className="text-sm text-slate-500">退票手续费 ¥{refundRules.refundFee}</span>
                )}
                {refundRules.changeFee !== undefined && refundRules.changeFee > 0 && (
                  <span className="text-sm text-slate-500">改期手续费 ¥{refundRules.changeFee}</span>
                )}
              </div>
              <ul className="space-y-2">
                {refundRules.conditions.map((condition, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {condition}
                  </li>
                ))}
              </ul>
            </div>

            {/* Additional Fees */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">费用说明</h2>
              <div className="space-y-3">
                {additionalFees.map((fee, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="font-medium text-slate-900">{fee.name}</p>
                      <p className="text-sm text-slate-500">{fee.description}</p>
                    </div>
                    <p className={`font-medium ${fee.amount === 0 ? 'text-green-600' : 'text-slate-900'}`}>
                      {fee.amount === 0 ? '免费' : `¥${fee.amount}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Price History */}
            <PriceChart data={priceHistory} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Flight Info */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">航班信息</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">航司</p>
                    <p className="font-medium text-slate-900">{flight.airline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">机型</p>
                    <p className="font-medium text-slate-900">{flight.aircraft}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">飞行时长</p>
                    <p className="font-medium text-slate-900">{flight.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">准点率</p>
                    <p className="font-medium text-green-600">{flight.punctuality}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                    <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">剩余座位</p>
                    <p className="font-medium text-orange-600">{flight.seats_left}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Monitor */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-2">价格监控</h3>
              <p className="text-blue-100 text-sm mb-4">设置价格提醒，降价时第一时间通知你</p>
              <button
                onClick={() => navigate('/monitor')}
                className="w-full py-2.5 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors"
              >
                添加监控
              </button>
            </div>

            {/* Similar Routes */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">相似航线</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <button
                    key={i}
                    onClick={() => navigate(`/search?from=${flight.dep_airport}&to=${flight.arr_airport}`)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-200 hover:bg-blue-50 transition-colors"
                  >
                    <div className="text-left">
                      <p className="font-medium text-slate-900">同一航线</p>
                      <p className="text-sm text-slate-500">其他日期</p>
                    </div>
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
