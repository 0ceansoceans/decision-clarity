"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearDraft,
  clearHistory,
  clearLatestSession,
  loadHistory,
  loadLatestSession,
  saveHistory
} from "../../lib/storage";
import { HistoryItem, SessionData } from "../../lib/types";
import { buildAnalysis, labelFor } from "../../lib/mockAnalysis";

export default function ResultPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [saveState, setSaveState] = useState<"idle" | "saved">("idle");

  useEffect(() => {
    const stored = loadLatestSession();
    if (stored) {
      setSession(stored);
    }
    setHistory(loadHistory());
    setHydrated(true);
  }, []);

  const analysis = useMemo(
    () => (session ? buildAnalysis(session.answers) : []),
    [session]
  );

  const contextLabel = useMemo(
    () =>
      session
        ? labelFor(session.answers.context, session.answers.contextOther)
        : "",
    [session]
  );

  const handleSaveReflection = () => {
    if (!session) return;
    const analysisData = buildAnalysis(session.answers);
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `mirror-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const newItem: HistoryItem = {
      id,
      createdAt: new Date().toISOString(),
      contextLabel,
      answers: session.answers,
      analysis: analysisData
    };
    const updated = [newItem, ...history];
    setHistory(updated);
    saveHistory(updated);
    setSaveState("saved");
  };

  const handleDeleteAll = () => {
    if (
      !window.confirm(
        "Delete all local Mirror data (sessions and saved reflections)?"
      )
    ) {
      return;
    }
    clearDraft();
    clearLatestSession();
    clearHistory();
    setSession(null);
    setHistory([]);
    setSaveState("idle");
  };

  const handleStartOver = () => {
    clearDraft();
    clearLatestSession();
    router.push("/session");
  };

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center text-slate-600">
          Loading your reflection...
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            No session found
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Start a new Mirror session to see your reflection.
          </p>
          <div className="mt-6 flex justify-center">
            <Link className="primary-btn" href="/session">
              Begin a session
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const created = new Date(session.createdAt);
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
              Reflection
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              Mirror reflection
            </h1>
            <p className="text-sm text-slate-500">Captured {formattedDate}</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={handleSaveReflection}
              disabled={saveState === "saved"}
              className="primary-btn w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saveState === "saved" ? "Saved" : "Save reflection"}
            </button>
            <Link className="secondary-btn w-full sm:w-auto" href="/history">
              View saved reflections
            </Link>
            <button
              type="button"
              onClick={handleStartOver}
              className="secondary-btn w-full sm:w-auto"
            >
              Start over
            </button>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleDeleteAll}
            className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-700"
          >
            Delete all data
          </button>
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

        <div className="mt-10 text-center text-sm text-slate-500">
          This reflection is deterministic and based solely on your answers in
          the latest session.
        </div>
      </div>
    </main>
  );
}
