"use client";

import type { SurveyFormValues } from "@/lib/types";

const STORAGE_KEY = "offline-submissions";

export const getPendingSubmissions = (): any[] => {
  if (typeof window === "undefined") {
    return [];
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
};

export const savePendingSubmissions = (submissions: any[]): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
};

export const addPendingSubmission = (submission: SurveyFormValues): void => {
  const submissions = getPendingSubmissions();
  submissions.push(submission);
  savePendingSubmissions(submissions);
};

export const clearPendingSubmissions = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(STORAGE_KEY);
};
