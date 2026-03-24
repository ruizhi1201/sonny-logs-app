'use client';

import { useState, useMemo } from 'react';
import LogCard from './LogCard';
import type { LogEntry } from '@/lib/github';

const FILTERS = ['All', 'Dayryz', 'NextSport', 'Paid Ads', 'General'];

interface DashboardProps {
  logs: LogEntry[];
}

export default function Dashboard({ logs }: DashboardProps) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => {
    let result = logs;

    // Filter by project
    if (activeFilter !== 'All') {
      result = result.filter((log) => log.projects.includes(activeFilter));
    }

    // Filter by search query
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (log) =>
          log.content.toLowerCase().includes(q) ||
          log.displayDate.toLowerCase().includes(q) ||
          log.projects.some((p) => p.toLowerCase().includes(q))
      );
    }

    return result;
  }, [logs, search, activeFilter]);

  return (
    <div className="min-h-screen" style={{ background: '#0A0F1E' }}>
      {/* Top Nav */}
      <header
        className="sticky top-0 z-10 px-4 pt-safe"
        style={{ background: 'rgba(10, 15, 30, 0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1F2937' }}
      >
        <div className="max-w-2xl mx-auto py-4">
          {/* Brand */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🧭</span>
              <span className="text-white font-bold text-lg">Sonny Logs</span>
            </div>
            <span className="text-gray-500 text-sm">{logs.length} entries</span>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search logs..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-white placeholder-gray-500 text-sm outline-none focus:ring-2 focus:ring-amber-500 transition"
              style={{ background: '#111827', border: '1px solid #1F2937' }}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-all"
                style={
                  activeFilter === filter
                    ? { background: '#F59E0B', color: '#0A0F1E' }
                    : { background: '#111827', color: '#9CA3AF', border: '1px solid #1F2937' }
                }
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-gray-500">No logs found</p>
            {(search || activeFilter !== 'All') && (
              <button
                onClick={() => { setSearch(''); setActiveFilter('All'); }}
                className="mt-3 text-sm text-amber-500 hover:text-amber-400"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <>
            {search && (
              <p className="text-gray-500 text-sm mb-4">
                {filtered.length} result{filtered.length !== 1 ? 's' : ''} for &ldquo;{search}&rdquo;
              </p>
            )}
            {filtered.map((log) => (
              <LogCard key={log.date} log={log} searchQuery={search} />
            ))}
          </>
        )}
      </main>
    </div>
  );
}
