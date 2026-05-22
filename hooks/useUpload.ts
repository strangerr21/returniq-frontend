"use client";

import { useState, useCallback, useRef } from "react";
import { DashboardData, UploadState, UploadStage } from "@/types";
import { analyzeFile } from "@/lib/api";
import { saveAnalysis } from "@/lib/store";

const UPLOAD_STAGES: { stage: UploadStage; label: string; progress: number }[] = [
  { stage: "validating", label: "Validating file structure", progress: 10 },
  { stage: "detecting", label: "Detecting columns", progress: 25 },
  { stage: "mapping", label: "Mapping review fields", progress: 40 },
  { stage: "processing", label: "Processing review rows", progress: 55 },
  { stage: "analyzing", label: "Running AI analysis", progress: 75 },
  { stage: "building", label: "Building operational insights", progress: 90 },
];

export function useUpload() {
  const [state, setState] = useState<UploadState>({
    status: "idle",
    progress: 0,
  });
  const [result, setResult] = useState<DashboardData | null>(null);
  const stageTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startStageAnimation = useCallback(() => {
    let currentIdx = 0;
    setState((prev) => ({
      ...prev,
      status: "processing",
      stage: UPLOAD_STAGES[0].stage,
      progress: UPLOAD_STAGES[0].progress,
    }));

    stageTimerRef.current = setInterval(() => {
      currentIdx++;
      if (currentIdx < UPLOAD_STAGES.length) {
        setState((prev) => ({
          ...prev,
          stage: UPLOAD_STAGES[currentIdx].stage,
          progress: UPLOAD_STAGES[currentIdx].progress,
        }));
      }
    }, 2200);
  }, []);

  const stopStageAnimation = useCallback(() => {
    if (stageTimerRef.current) {
      clearInterval(stageTimerRef.current);
      stageTimerRef.current = null;
    }
  }, []);

  const upload = useCallback(async (
    file: File,
    provider?: string,
    model?: string,
  ) => {
    // If no provider/model explicitly passed, read from persisted settings
    const { loadModelConfig } = await import("@/lib/store");
    const config = loadModelConfig();
    const resolvedProvider = provider ?? config.provider;
    const resolvedModel = model ?? config.model;

    setState({ status: "uploading", progress: 5, stage: "validating" });

    try {
      startStageAnimation();
      const data = await analyzeFile(file, resolvedProvider, resolvedModel);
      stopStageAnimation();
      setState({ status: "complete", progress: 100 });
      setResult(data);
      saveAnalysis(data);
    } catch (error) {
      stopStageAnimation();
      const message =
        error instanceof Error ? error.message : "Upload failed";
      setState({ status: "error", progress: 0, error: message });
    }
  }, [startStageAnimation, stopStageAnimation]);

  const reset = useCallback(() => {
    stopStageAnimation();
    setState({ status: "idle", progress: 0 });
    setResult(null);
  }, [stopStageAnimation]);

  return { state, result, upload, reset };
}
