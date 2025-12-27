import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="glass-card w-full max-w-3xl p-10 sm:p-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Decision Clarity Session
          </div>
          <div className="hidden text-xs text-slate-500 sm:block">
            Structured reflection, no fluff.
          </div>
        </div>
        <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
          Decision Clarity Session
        </h1>
        <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-slate-700">
          This is not motivation and not advice.
          {"\n"}This is a structured thinking session for people who are generally
          doing fine,
          {"\n"}but want to examine how they actually make decisions.
          {"\n"}You will answer a set of direct questions.
          {"\n"}In a few days, you will receive a written analysis of your
          answers.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link className="primary-btn" href="/session">
            View your thinking
          </Link>
          <div className="text-sm text-slate-500">
            No AI, no email collection — just your own clarity.
          </div>
        </div>
      </div>
    </main>
  );
}
