"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearHistory, loadHistory } from "../../lib/storage";
import { HistoryItem } from "../../lib/types";
import { previewFromAnalysis } from "../../lib/mockAnalysis";

export default function HistoryPage() {
  const [hydrated, setHydrated] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
    setHydrated(true);
  }, []);

  const handleClear = () => {
    if (
      !window.confirm("Clear all saved reflections? This only affects local data.")
    ) {
      return;
    }
    clearHistory();
    setHistory([]);
  };

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center text-slate-600">
          Loading saved reflections...
        </div>
      </main>
    );
  }

  if (history.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            Saved reflections
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            No reflections saved yet.
          </p>
          <div className="mt-6 flex justify-center">
            <Link className="primary-btn" href="/session">
              Start a new session
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="glass-card w-full max-w-5xl p-6 sm:p-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              History
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              Saved reflections
            </h1>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="text-sm font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-700"
          >
            Clear history
          </button>
        </div>

        <div className="mt-8 grid gap-4">
          {history.map((item) => {
            const created = new Date(item.createdAt);
            const dateLabel = created.toLocaleString(undefined, {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            });
            const preview = previewFromAnalysis(item.analysis);
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {item.contextLabel}
                  </div>
                  <div className="text-xs text-slate-500">{dateLabel}</div>
                </div>
                <div className="text-sm text-slate-700 leading-relaxed">
                  {preview}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    className="primary-btn w-full sm:w-auto"
                    href={`/history/${item.id}`}
                  >
                    Open
                  </Link>
                  <Link
                    className="text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-800"
                    href="/session"
                  >
                    Start a new session
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
