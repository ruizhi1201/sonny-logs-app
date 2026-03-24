'use client';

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

interface LogDetailProps {
  log: LogEntry;
}

export default function LogDetail({ log }: LogDetailProps) {
  return (
    <div className="min-h-screen" style={{ background: '#0A0F1E' }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10 px-4"
        style={{ background: 'rgba(10, 15, 30, 0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1F2937' }}
      >
        <div className="max-w-2xl mx-auto py-4 flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-amber-400 transition-colors"
          >
            ← Back
          </Link>
          <div className="flex items-center gap-2 ml-1">
            <span className="text-white font-semibold">{log.displayDate}</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Date + Tags */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🧭</span>
            <h1 className="text-2xl font-bold text-white">{log.displayDate}</h1>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {log.projects.map((p) => {
              const style = getProjectStyle(p);
              return (
                <span
                  key={p}
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{ background: style.bg, color: style.text }}
                >
                  {p}
                </span>
              );
            })}
          </div>
        </div>

        {/* Markdown Content */}
        <div
          className="rounded-2xl p-5"
          style={{ background: '#111827', border: '1px solid #1F2937' }}
        >
          <div className="prose prose-invert prose-sm max-w-none text-gray-300
            prose-headings:text-white prose-headings:font-bold
            prose-h1:text-xl prose-h2:text-lg prose-h2:text-amber-400 prose-h3:text-base
            prose-strong:text-white prose-a:text-amber-400 prose-a:no-underline hover:prose-a:underline
            prose-code:bg-gray-800 prose-code:text-amber-300 prose-code:rounded prose-code:px-1
            prose-pre:bg-gray-800 prose-pre:rounded-xl
            prose-li:text-gray-300 prose-ul:space-y-1
            prose-blockquote:border-amber-500 prose-blockquote:text-gray-400
          ">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{log.content}</ReactMarkdown>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl transition-colors"
            style={{ background: '#111827', color: '#F59E0B', border: '1px solid #1F2937' }}
          >
            ← Back to all logs
          </Link>
        </div>
      </main>
    </div>
  );
}
