import { DashboardData } from "@/types";

const STORAGE_KEY = "returniq_analysis";
const MODEL_CONFIG_KEY = "returniq_model_config";

// ── Analysis persistence ──────────────────────────────────────────────────────

export function saveAnalysis(data: DashboardData): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}

export function loadAnalysis(): DashboardData | null {
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function clearAnalysis(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// ── AI Model config persistence ───────────────────────────────────────────────

export interface ModelConfig {
  provider: string;
  model: string;
  display_name: string;
}

const DEFAULT_MODEL_CONFIG: ModelConfig = {
  provider: "hf",
  model: "microsoft/Phi-4-mini-instruct:featherless-ai",
  display_name: "Microsoft / Phi-4 Mini Instruct",
};

export function saveModelConfig(config: ModelConfig): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(MODEL_CONFIG_KEY, JSON.stringify(config));
  }
}

export function loadModelConfig(): ModelConfig {
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem(MODEL_CONFIG_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        return DEFAULT_MODEL_CONFIG;
      }
    }
  }
  return DEFAULT_MODEL_CONFIG;
}

export function clearModelConfig(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(MODEL_CONFIG_KEY);
  }
}
