import { SessionData, SessionDraft } from "./types";

const DRAFT_KEY = "decisionSessionDraft";
const LATEST_SESSION_KEY = "latestSession";

const isBrowser = () => typeof window !== "undefined";

const safeParse = <T>(value: string | null): T | null => {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (error) {
    console.warn("Failed to parse storage value", error);
    return null;
  }
};

export const loadDraft = (): SessionDraft | null => {
  if (!isBrowser()) return null;
  const stored = window.localStorage.getItem(DRAFT_KEY);
  return safeParse<SessionDraft>(stored);
};

export const saveDraft = (draft: SessionDraft) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
};

export const clearDraft = () => {
  if (!isBrowser()) return;
  window.localStorage.removeItem(DRAFT_KEY);
};

export const loadLatestSession = (): SessionData | null => {
  if (!isBrowser()) return null;
  const stored = window.localStorage.getItem(LATEST_SESSION_KEY);
  return safeParse<SessionData>(stored);
};

export const saveLatestSession = (data: SessionData) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(LATEST_SESSION_KEY, JSON.stringify(data));
};

export const clearLatestSession = () => {
  if (!isBrowser()) return;
  window.localStorage.removeItem(LATEST_SESSION_KEY);
};
