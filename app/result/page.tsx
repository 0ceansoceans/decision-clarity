"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearDraft,
  clearLatestSession,
  loadLatestSession
} from "../../lib/storage";
import { SessionAnswers, SessionData } from "../../lib/types";

type AnalysisSection = {
  title: string;
  items: string[];
};

const labelFor = (value: string, otherValue: string) => {
  if (value === "Other") {
    return otherValue.trim() || "Other";
  }
  return value;
};

const buildAnalysis = (answers: SessionAnswers): AnalysisSection[] => {
  const contextLabel = labelFor(answers.context, answers.contextOther);
  const resourceLabel = labelFor(answers.resource, answers.resourceOther);
  const blockerLabel = labelFor(answers.blocker, answers.blockerOther);
  const actionTrimmed = answers.action7days.trim();
  const weakAction =
    actionTrimmed.toLowerCase().includes("none") || actionTrimmed.length < 20;

  return [
    {
      title: "A. Immediate tension",
      items: [
        `You are making this decision as a ${contextLabel}.`,
        `Primary fear if you commit: ${answers.fear.trim()}.`
      ]
    },
    {
      title: "B. Evidence on the table",
      items: [
        `Directions you are weighing: ${answers.directions.trim()}.`,
        weakAction
          ? "Action is thin: the last 7 days show little movement (you noted none or kept it very brief)."
          : `Recent action backing your intent: ${actionTrimmed}.`
      ]
    },
    {
      title: "C. What you keep postponing",
      items: [
        `Main thing being postponed: ${answers.postponing.trim()}.`,
        `Likely 30-day outcome if nothing shifts: ${answers.outcome30.trim()}.`
      ]
    },
    {
      title: "D. Direction of travel",
      items: [
        `What “moving in the right direction” means in 3 months: ${answers.trueIn3Months.trim()}.`
      ]
    },
    {
      title: "E. Resources and friction",
      items: [
        `Strongest resource available: ${resourceLabel}.`,
        `Biggest internal drag: ${blockerLabel}.`
      ]
    },
    {
      title: "F. The decision underneath",
      items: [
        `The choice you are avoiding: ${answers.avoidingDecision.trim()}.`
      ]
    }
  ];
};

export default function ResultPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadLatestSession();
    if (stored) {
      setSession(stored);
    }
    setHydrated(true);
  }, []);

  const analysis = useMemo(
    () => (session ? buildAnalysis(session.answers) : []),
    [session]
  );

  const handleStartOver = () => {
    clearDraft();
    clearLatestSession();
    router.push("/session");
  };

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center text-slate-600">
          Loading your result...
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
            Start a new Decision Clarity Session to see your mock analysis.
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
              Mock Analysis
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              Decision Clarity Session
            </h1>
            <p className="text-sm text-slate-500">Captured {formattedDate}</p>
          </div>
          <button
            type="button"
            onClick={handleStartOver}
            className="primary-btn w-full sm:w-auto"
          >
            Start over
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
          This mock analysis is deterministic and based solely on your answers
          in the latest session.
        </div>
      </div>
    </main>
  );
}
