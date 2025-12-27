"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BlockerOption,
  ContextOption,
  ResourceOption,
  SessionAnswers,
  SessionData
} from "../../lib/types";
import {
  clearDraft,
  clearLatestSession,
  loadDraft,
  saveDraft,
  saveLatestSession
} from "../../lib/storage";

const totalSteps = 10;

const contextOptions: ContextOption[] = [
  "Student",
  "Employed professional",
  "Entrepreneur / Founder",
  "Specialist (doctor, engineer, etc.)",
  "Other"
];

const resourceOptions: ResourceOption[] = [
  "Time",
  "Energy",
  "Money",
  "Skills",
  "People / connections",
  "Other"
];

const blockerOptions: BlockerOption[] = [
  "Laziness",
  "Fear of failure",
  "Procrastination",
  "Perfectionism",
  "Self-doubt",
  "Other"
];

const createEmptyAnswers = (): SessionAnswers => ({
  context: "",
  contextOther: "",
  directions: "",
  postponing: "",
  fear: "",
  trueIn3Months: "",
  resource: "",
  resourceOther: "",
  blocker: "",
  blockerOther: "",
  outcome30: "",
  action7days: "",
  avoidingDecision: ""
});

type TextFieldKey =
  | "directions"
  | "postponing"
  | "fear"
  | "trueIn3Months"
  | "outcome30"
  | "action7days"
  | "avoidingDecision";

const hasContent = (value: string) => value.trim().length > 0;

export default function SessionPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<SessionAnswers>(createEmptyAnswers());
  const [currentStep, setCurrentStep] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setAnswers(draft.answers);
      setCurrentStep(draft.currentStep ?? 0);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveDraft({
      answers,
      currentStep,
      updatedAt: new Date().toISOString()
    });
  }, [answers, currentStep, hydrated]);

  const updateAnswer = <K extends keyof SessionAnswers>(
    key: K,
    value: SessionAnswers[K]
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const isCurrentStepValid = useMemo(() => {
    switch (currentStep) {
      case 0:
        return (
          answers.context !== "" &&
          (answers.context !== "Other" || hasContent(answers.contextOther))
        );
      case 1:
        return hasContent(answers.directions);
      case 2:
        return hasContent(answers.postponing);
      case 3:
        return hasContent(answers.fear);
      case 4:
        return hasContent(answers.trueIn3Months);
      case 5:
        return (
          answers.resource !== "" &&
          (answers.resource !== "Other" || hasContent(answers.resourceOther))
        );
      case 6:
        return (
          answers.blocker !== "" &&
          (answers.blocker !== "Other" || hasContent(answers.blockerOther))
        );
      case 7:
        return hasContent(answers.outcome30);
      case 8:
        return hasContent(answers.action7days);
      case 9:
        return hasContent(answers.avoidingDecision);
      default:
        return false;
    }
  }, [answers, currentStep]);

  const handleNext = () => {
    if (!isCurrentStepValid) return;
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleRestart = () => {
    clearDraft();
    clearLatestSession();
    setAnswers(createEmptyAnswers());
    setCurrentStep(0);
  };

  const handleSubmit = () => {
    if (!isCurrentStepValid) return;
    const sessionData: SessionData = {
      answers,
      createdAt: new Date().toISOString()
    };
    saveLatestSession(sessionData);
    clearDraft();
    router.push("/result");
  };

  const renderLongText = (
    key: TextFieldKey,
    question: string,
    placeholder?: string,
    helper?: string
  ) => (
    <div>
      <label
        className="text-lg font-semibold text-slate-900"
        htmlFor={key}
      >
        {question}
      </label>
      {helper ? (
        <p className="mt-2 text-sm text-slate-500">{helper}</p>
      ) : null}
      <textarea
        id={key}
        className="input-field mt-4 min-h-[180px] resize-none text-base leading-relaxed"
        placeholder={placeholder}
        value={answers[key]}
        onChange={(event) => updateAnswer(key, event.target.value)}
        required
      />
    </div>
  );

  const renderChoiceList = <T extends string>(
    options: T[],
    selected: string,
    name: string,
    onSelect: (value: T) => void
  ) => (
    <div className="mt-6 grid gap-3">
      {options.map((option) => {
        const active = selected === option;
        return (
          <label
            key={option}
            className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-4 transition ${
              active
                ? "border-slate-900 bg-white/90 shadow-subtle"
                : "border-white/60 bg-white/70 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  active ? "border-slate-900 bg-slate-900" : "border-slate-400 bg-white/80"
                }`}
              >
                {active ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                ) : null}
              </span>
              <span className="text-sm font-medium text-slate-900">{option}</span>
            </div>
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={active}
              onChange={() => onSelect(option)}
            />
          </label>
        );
      })}
    </div>
  );

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <p className="text-xl font-semibold text-slate-900">
              In what context are you making this decision right now?
            </p>
            {renderChoiceList(contextOptions, answers.context, "context", (value) =>
              updateAnswer("context", value)
            )}
            {answers.context === "Other" ? (
              <div className="mt-4">
                <label
                  htmlFor="contextOther"
                  className="text-sm font-medium text-slate-700"
                >
                  Brief context
                </label>
                <input
                  id="contextOther"
                  className="input-field mt-2"
                  placeholder="Describe your situation briefly"
                  value={answers.contextOther}
                  onChange={(event) => updateAnswer("contextOther", event.target.value)}
                />
              </div>
            ) : null}
          </div>
        );
      case 1:
        return renderLongText(
          "directions",
          "What 2–3 directions are you realistically considering right now?",
          "List the directions you are weighing."
        );
      case 2:
        return renderLongText(
          "postponing",
          "What are you postponing the most, and why? (one main reason)",
          "Be direct about the main thing you are putting off."
        );
      case 3:
        return renderLongText(
          "fear",
          "What do you fear losing the most if you make a clear choice?",
          "Name the main loss you worry about."
        );
      case 4:
        return renderLongText(
          "trueIn3Months",
          "What would need to be true in 3 months for you to say: “I am moving in the right direction”?",
          "Describe what would signal progress."
        );
      case 5:
        return (
          <div>
            <p className="text-xl font-semibold text-slate-900">
              Which ONE resource do you currently have the most of?
            </p>
            {renderChoiceList(resourceOptions, answers.resource, "resource", (value) =>
              updateAnswer("resource", value)
            )}
            {answers.resource === "Other" ? (
              <div className="mt-4">
                <label
                  htmlFor="resourceOther"
                  className="text-sm font-medium text-slate-700"
                >
                  Name the resource
                </label>
                <input
                  id="resourceOther"
                  className="input-field mt-2"
                  placeholder="What resource is strongest?"
                  value={answers.resourceOther}
                  onChange={(event) => updateAnswer("resourceOther", event.target.value)}
                />
              </div>
            ) : null}
          </div>
        );
      case 6:
        return (
          <div>
            <p className="text-xl font-semibold text-slate-900">
              Which ONE internal obstacle slows you down the most?
            </p>
            {renderChoiceList(blockerOptions, answers.blocker, "blocker", (value) =>
              updateAnswer("blocker", value)
            )}
            {answers.blocker === "Other" ? (
              <div className="mt-4">
                <label
                  htmlFor="blockerOther"
                  className="text-sm font-medium text-slate-700"
                >
                  Name the obstacle
                </label>
                <input
                  id="blockerOther"
                  className="input-field mt-2"
                  placeholder="What gets in the way most?"
                  value={answers.blockerOther}
                  onChange={(event) => updateAnswer("blockerOther", event.target.value)}
                />
              </div>
            ) : null}
          </div>
        );
      case 7:
        return renderLongText(
          "outcome30",
          "If nothing changes in the next 30 days, what is the most likely outcome?",
          "Describe the realistic outcome."
        );
      case 8:
        return renderLongText(
          "action7days",
          "Name one action from the last 7 days that actually supports your claim that you want to move forward.",
          "Be specific about what you did.",
          "You can write 'none' — that's fine."
        );
      case 9:
        return renderLongText(
          "avoidingDecision",
          "What decision are you actually avoiding making?",
          "State the decision plainly."
        );
      default:
        return null;
    }
  };

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="glass-card w-full max-w-xl p-8 text-center text-slate-600">
          Loading your session...
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="glass-card w-full max-w-4xl p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Step {currentStep + 1} of {totalSteps}
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              Decision Clarity Session
            </h1>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="text-sm font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-700"
          >
            Restart
          </button>
        </div>

        <div className="mt-8">{renderStep()}</div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="secondary-btn w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back
          </button>
          {currentStep < totalSteps - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!isCurrentStepValid}
              className="primary-btn w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isCurrentStepValid}
              className="primary-btn w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-50"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
