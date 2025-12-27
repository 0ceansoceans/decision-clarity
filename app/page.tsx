"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [introPhase, setIntroPhase] = useState<"active" | "exiting" | "done">(
    "active"
  );

  const handleEnter = () => {
    if (introPhase !== "active") return;
    setIntroPhase("exiting");
    // Fade/slide away, then remove overlay to keep the page fully interactive.
    setTimeout(() => setIntroPhase("done"), 720);
  };

  return (
    <main className="flex min-h-screen flex-col items-center px-4 pb-14 pt-2 sm:pt-4">
      {introPhase !== "done" && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-white via-slate-50 to-slate-100 backdrop-blur-xl transition-all duration-700 ${
            introPhase === "exiting"
              ? "pointer-events-none opacity-0 translate-y-2"
              : "opacity-100 translate-y-0"
          }`}
        >
          <button
            type="button"
            onClick={handleEnter}
            className="group relative flex h-full w-full items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-slate-900"
            aria-label="Enter Mirror"
          >
            {/* Full-screen intro with logo only */}
            <div className="relative flex h-screen w-screen items-center justify-center">
              <Image
                src="/img/logo-1.png"
                alt="Mirror logo"
                fill
                className="intro-logo-floating object-contain transition duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.015]"
                priority
                sizes="100vw"
              />
              <span className="absolute bottom-12 left-1/2 -translate-x-1/2 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500/80">
                tap to continue
              </span>
            </div>
          </button>
        </div>
      )}

      <section className="w-full max-w-5xl overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-subtle backdrop-blur-xl transition-transform duration-500 hover:-translate-y-0.5">
        {/* Hero image for Mirror landing */}
        <div className="relative h-64 w-full sm:h-80">
          <Image
            src="/img/header-1.png"
            alt="Mirror header"
            fill
            priority
            sizes="(min-width: 1024px) 960px, (min-width: 640px) 90vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/60 to-white/20" />
        </div>

        <div className="space-y-4 p-8 sm:p-12">
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Mirror session
          </h1>
          <p className="whitespace-pre-line text-base leading-relaxed text-slate-700">
            Mirror is not motivation and not advice.
            {"\n"}This is a structured thinking session for people who are
            generally doing fine,
            {"\n"}but want to examine how they actually make decisions.
            {"\n"}You will answer a set of direct questions.
            {"\n"}In a few days, you will receive a written analysis of your
            answers.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link className="primary-btn w-full sm:w-auto" href="/session">
              View your thinking
            </Link>
            <div className="text-sm text-slate-500">
              No AI, no email collection — just your own clarity.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
