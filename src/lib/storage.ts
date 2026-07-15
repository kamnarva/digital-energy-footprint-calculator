import type { CalculationResult } from "@/types/energy";

const HISTORY_KEY = "digital-energy-footprint-history";
const HISTORY_LIMIT = 20;

export function readHistory(): CalculationResult[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as CalculationResult[]) : [];
  } catch {
    return [];
  }
}

export function saveHistoryItem(result: CalculationResult) {
  if (typeof window === "undefined") {
    return;
  }

  const history = readHistory().filter((item) => item.id !== result.id);
  const next = [result, ...history].slice(0, HISTORY_LIMIT);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

export function clearHistory() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(HISTORY_KEY);
}
