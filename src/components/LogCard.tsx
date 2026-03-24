'use client';

import { useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { LogEntry } from '@/lib/github';

const PROJECT_COLORS: Record<string, { bg: string; text: string }> = {
  Dayryz: { bg: '#1E3A5F', text: '#60A5FA' },
  NextSport: { bg: '#14532D', text: '#4ADE80' },
  'Paid Ads': { bg: '#451A03', text: '#FB923C' },
  General: { bg: '#1C1F2E', text: '#94A3B8' },
};

function getProjectStyle(project: string) {
  return PROJECT_COLORS[project] || { bg: '#1C1F2E', text: '#94A3B8' };
}

function highlight(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} style={{ background: '#F59E0B', color: '#0A0F1E', borderRadius: 2 }}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}

interface LogCardProps {
  log: LogEntry;
  searchQuery?: string;
}

export default function LogCard({ log, searchQuery = '' }: LogCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-2xl p-5 mb-4 transition-all hover:shadow-lg"
      style={{ background: '#111827', border: '1px solid #1F2937' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <Link href={`/log/${log.date}`}>
            <h2 className="text-lg font-bold text-white hover:text-amber-400 transition-colors cursor-pointer">
              {log.displayDate}
            </h2>
          </Link>
          <div className="flex flex-wrap gap-2 mt-2">
            {log.projects.map((p) => {
              const style = getProjectStyle(p);
              return (
                <span
                  key={p}
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: style.bg, color: style.text }}
                >
                  {p}
                </span>
              );
            })}
          </div>
        </div>
        <Link
          href={`/log/${log.date}`}
          className="shrink-0 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
          style={{ background: '#1F2937', color: '#F59E0B' }}
        >
          View →
        </Link>
      </div>

      {/* Summary */}
      <p className="text-gray-400 text-sm leading-relaxed">
        {highlight(log.summary, searchQuery)}
      </p>

      {/* Expand / Collapse */}
      <div className="mt-3">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-amber-500 hover:text-amber-400 font-medium transition-colors"
        >
          {expanded ? '▲ Collapse' : '▼ Read More'}
        </button>
      </div>

      {expanded && (
        <div
          className="mt-4 pt-4 prose prose-invert prose-sm max-w-none text-gray-300"
          style={{ borderTop: '1px solid #1F2937' }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{log.content}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
