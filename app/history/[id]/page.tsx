"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { loadHistory, saveHistory } from "../../../lib/storage";
import { AnalysisData, HistoryItem } from "../../../lib/types";

export default function HistoryDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const historyId = params?.id;

  const [hydrated, setHydrated] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [entry, setEntry] = useState<HistoryItem | null>(null);

  useEffect(() => {
    const items = loadHistory();
    setHistory(items);
    const found = items.find((item) => item.id === historyId) ?? null;
    setEntry(found);
    setHydrated(true);
  }, [historyId]);

  const handleDelete = () => {
    if (!entry) return;
    if (!window.confirm("Delete this saved reflection?")) return;
    const remaining = history.filter((item) => item.id !== entry.id);
    setHistory(remaining);
    saveHistory(remaining);
    router.push("/history");
  };

  const analysis: AnalysisData = useMemo(
    () => entry?.analysis ?? [],
    [entry?.analysis]
  );

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center text-slate-600">
          Loading reflection...
        </div>
      </main>
    );
  }

  if (!entry) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            Reflection not found
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            It may have been deleted from local history.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link className="primary-btn" href="/history">
              Back to saved reflections
            </Link>
            <Link className="secondary-btn" href="/session">
              Start a new session
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const created = new Date(entry.createdAt);
  const formattedDate = created.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="glass-card w-full max-w-4xl p-6 sm:p-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Saved reflection
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              {entry.contextLabel}
            </h1>
            <p className="text-sm text-slate-500">Captured {formattedDate}</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <Link className="secondary-btn w-full sm:w-auto" href="/history">
              Back to history
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              className="primary-btn w-full sm:w-auto"
            >
              Delete this reflection
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {analysis.map((section) => (
            <div
              key={section.title}
              className="rounded-xl border border-white/50 bg-white/60 p-4 shadow-sm"
            >
              <h2 className="text-base font-semibold text-slate-900">
                {section.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {section.items.map((item, index) => (
                  <li key={index} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
