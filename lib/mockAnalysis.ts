import { AnalysisData, SessionAnswers } from "./types";

export const labelFor = (value: string, otherValue: string) => {
  if (value === "Other") {
    return otherValue.trim() || "Other";
  }
  return value;
};

export const buildAnalysis = (answers: SessionAnswers): AnalysisData => {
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

export const previewFromAnalysis = (analysis: AnalysisData): string => {
  const firstSection = analysis[0];
  if (!firstSection) return "";
  const firstLine = firstSection.items[0] ?? "";
  const maxLength = 160;
  if (firstLine.length <= maxLength) return firstLine;
  return `${firstLine.slice(0, maxLength)}…`;
};
