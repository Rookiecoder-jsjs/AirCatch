import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import dayjs from 'dayjs';
import type { PricePoint } from '../../types';

interface PriceChartProps {
  data: PricePoint[];
}

export function PriceChart({ data }: PriceChartProps) {
  const stats = useMemo(() => {
    if (data.length === 0) return { min: 0, max: 0, avg: 0 };
    const prices = data.map((d) => d.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
      avg: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    };
  }, [data]);

  const recommendation = useMemo(() => {
    if (data.length < 2) return { text: '数据不足', type: 'neutral' };
    const current = data[data.length - 1].price;
    const avg = stats.avg;
    if (current <= stats.min * 1.1) {
      return { text: '当前价格处于低位，建议入手', type: 'positive' };
    } else if (current >= stats.max * 0.9) {
      return { text: '当前价格偏高，建议观望', type: 'negative' };
    } else if (current < avg) {
      return { text: '价格低于平均水平，性价比较高', type: 'positive' };
    }
    return { text: '价格处于正常区间', type: 'neutral' };
  }, [data, stats]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">价格走势</h3>
        <span className={`text-sm px-3 py-1 rounded-full ${
          recommendation.type === 'positive'
            ? 'bg-green-50 text-green-600'
            : recommendation.type === 'negative'
            ? 'bg-red-50 text-red-600'
            : 'bg-slate-100 text-slate-600'
        }`}>
          {recommendation.text}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-xs text-slate-500 mb-1">最低价</p>
          <p className="text-lg font-bold text-green-600">¥{stats.min}</p>
        </div>
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-xs text-slate-500 mb-1">均价</p>
          <p className="text-lg font-bold text-slate-600">¥{stats.avg}</p>
        </div>
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-xs text-slate-500 mb-1">最高价</p>
          <p className="text-lg font-bold text-red-600">¥{stats.max}</p>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => dayjs(date).format('MM-DD')}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis
              tickFormatter={(value) => `¥${value}`}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
              domain={['auto', 'auto']}
            />
            <Tooltip
              formatter={(value) => [`¥${value}`, '价格']}
              labelFormatter={(label) => dayjs(label as string).format('YYYY-MM-DD')}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
            />
            <ReferenceLine y={stats.avg} stroke="#94a3b8" strokeDasharray="5 5" label={{ value: '均价', fontSize: 10, fill: '#94a3b8' }} />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5, fill: '#3b82f6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-slate-400 mt-2 text-center">数据来源：近30天历史价格统计</p>
    </div>
  );
}
