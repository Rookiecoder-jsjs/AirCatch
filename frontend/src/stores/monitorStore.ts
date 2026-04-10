import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MonitorItem } from '../types';
import { mockMonitors } from '../mock/data';

interface MonitorState {
  monitors: MonitorItem[];
  addMonitor: (monitor: Omit<MonitorItem, 'id' | 'createdAt' | 'status'>) => void;
  removeMonitor: (id: string) => void;
  updateMonitor: (id: string, updates: Partial<MonitorItem>) => void;
  toggleMonitor: (id: string) => void;
}

export const useMonitorStore = create<MonitorState>()(
  persist(
    (set) => ({
      monitors: mockMonitors,
      addMonitor: (monitor) =>
        set((state) => ({
          monitors: [
            ...state.monitors,
            {
              ...monitor,
              id: `m${Date.now()}`,
              createdAt: new Date().toISOString(),
              status: 'active',
            },
          ],
        })),
      removeMonitor: (id) =>
        set((state) => ({
          monitors: state.monitors.filter((m) => m.id !== id),
        })),
      updateMonitor: (id, updates) =>
        set((state) => ({
          monitors: state.monitors.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
      toggleMonitor: (id) =>
        set((state) => ({
          monitors: state.monitors.map((m) =>
            m.id === id
              ? { ...m, status: m.status === 'active' ? 'paused' : 'active' }
              : m
          ),
        })),
    }),
    {
      name: 'flight-monitor-storage',
    }
  )
);
