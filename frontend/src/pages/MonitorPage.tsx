import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMonitorStore } from '../stores/monitorStore';
import dayjs from 'dayjs';

export function MonitorPage() {
  const navigate = useNavigate();
  const { monitors, removeMonitor, toggleMonitor } = useMonitorStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newMonitor, setNewMonitor] = useState({
    from: '',
    to: '',
    date: '',
    priceThreshold: 300,
  });

  const handleCreate = () => {
    if (newMonitor.from && newMonitor.to) {
      useMonitorStore.getState().addMonitor({
        from: newMonitor.from,
        to: newMonitor.to,
        date: newMonitor.date || undefined,
        priceThreshold: newMonitor.priceThreshold,
        enableNotification: true,
        notifyType: 'browser',
      });
      setShowCreateModal(false);
      setNewMonitor({ from: '', to: '', date: '', priceThreshold: 300 });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">价格监控</h1>
              <p className="text-sm text-slate-500 mt-1">设置价格提醒，降价时第一时间通知你</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
            >
              添加监控
            </button>
          </div>
        </div>
      </div>

      {/* Monitor List */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {monitors.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <p className="text-slate-500 text-lg mb-2">暂无监控</p>
            <p className="text-slate-400 text-sm mb-4">添加关注的航线，价格下降时通知你</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600"
            >
              添加第一个监控
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {monitors.map((monitor) => (
              <div
                key={monitor.id}
                className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900">
                        {monitor.from} → {monitor.to}
                      </h3>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded ${
                          monitor.status === 'active'
                            ? 'bg-green-50 text-green-600'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {monitor.status === 'active' ? '监控中' : '已暂停'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      {monitor.date ? (
                        <span>{monitor.date}</span>
                      ) : monitor.dateRange ? (
                        <span>
                          {monitor.dateRange.start} 至 {monitor.dateRange.end}
                        </span>
                      ) : (
                        <span>任意日期</span>
                      )}
                      <span className="text-orange-500 font-medium">
                        ¥{monitor.priceThreshold} 以下提醒
                      </span>
                      <span>创建于 {dayjs(monitor.createdAt).format('MM-DD')}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleMonitor(monitor.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        monitor.status === 'active'
                          ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          : 'bg-green-50 text-green-600 hover:bg-green-100'
                      }`}
                    >
                      {monitor.status === 'active' ? '暂停' : '启用'}
                    </button>
                    <button
                      onClick={() => navigate(`/search?from=${monitor.from}&to=${monitor.to}`)}
                      className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition-colors"
                    >
                      查看航班
                    </button>
                    <button
                      onClick={() => removeMonitor(monitor.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900 mb-4">添加价格监控</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">出发城市</label>
                <input
                  type="text"
                  value={newMonitor.from}
                  onChange={(e) => setNewMonitor({ ...newMonitor, from: e.target.value })}
                  placeholder="例如：北京"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">到达城市</label>
                <input
                  type="text"
                  value={newMonitor.to}
                  onChange={(e) => setNewMonitor({ ...newMonitor, to: e.target.value })}
                  placeholder="例如：上海"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">期望日期（可选）</label>
                <input
                  type="date"
                  value={newMonitor.date}
                  onChange={(e) => setNewMonitor({ ...newMonitor, date: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">心理价位（元）</label>
                <input
                  type="number"
                  value={newMonitor.priceThreshold}
                  onChange={(e) => setNewMonitor({ ...newMonitor, priceThreshold: Number(e.target.value) })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200"
              >
                取消
              </button>
              <button
                onClick={handleCreate}
                disabled={!newMonitor.from || !newMonitor.to}
                className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50"
              >
                创建监控
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
