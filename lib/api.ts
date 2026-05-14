import { DashboardData } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export const ACCEPTED_FILE_TYPES = [".csv", ".xlsx", ".xls"];

export function isAcceptedFileType(filename: string): boolean {
  const lower = filename.toLowerCase();
  return ACCEPTED_FILE_TYPES.some((ext) => lower.endsWith(ext));
}

export async function analyzeFile(file: File): Promise<DashboardData> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Analysis failed" }));
    throw new Error(error.detail || `HTTP ${response.status}`);
  }

  return response.json();
}

/** @deprecated Use analyzeFile instead. Kept for backward compatibility. */
export const analyzeCSV = analyzeFile;
