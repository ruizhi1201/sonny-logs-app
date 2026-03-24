'use client';

import { useState, useEffect } from 'react';

const PASSWORD_KEY = 'sonny_logs_auth';
const CORRECT_PASSWORD = process.env.NEXT_PUBLIC_DASHBOARD_PASSWORD || 'ruizhi2026';

interface PasswordGateProps {
  children: React.ReactNode;
}

export default function PasswordGate({ children }: PasswordGateProps) {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(PASSWORD_KEY);
    setAuthed(stored === 'true');
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (input === CORRECT_PASSWORD) {
        localStorage.setItem(PASSWORD_KEY, 'true');
        setAuthed(true);
        setError('');
      } else {
        setError('Incorrect password');
        setInput('');
      }
      setLoading(false);
    }, 400);
  };

  // Still checking localStorage
  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0A0F1E' }}>
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: '#0A0F1E' }}
      >
        <div className="w-full max-w-sm">
          {/* Logo */}
          <div className="text-center mb-10">
            <div className="text-5xl mb-4">🧭</div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Sonny Logs</h1>
            <p className="text-gray-400 mt-2 text-sm">Your daily session journal</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter password"
                autoFocus
                className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 text-sm outline-none focus:ring-2 focus:ring-amber-500 transition"
                style={{ background: '#111827', border: '1px solid #1F2937' }}
              />
            </div>
            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading || !input}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: '#F59E0B', color: '#0A0F1E' }}
            >
              {loading ? 'Checking...' : 'Enter'}
            </button>
          </form>

          <p className="text-center text-gray-600 text-xs mt-8">Private — Ruizhi only</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
