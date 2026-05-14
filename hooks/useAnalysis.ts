"use client";

import { useState, useEffect } from "react";
import { DashboardData } from "@/types";
import { loadAnalysis } from "@/lib/store";
import { DEMO_DATA } from "@/lib/demo-data";

export function useAnalysis() {
  const [data, setData] = useState<DashboardData>(DEMO_DATA);
  const [isDemo, setIsDemo] = useState(true);

  useEffect(() => {
    const stored = loadAnalysis();
    if (stored) {
      setData(stored);
      setIsDemo(false);
    }
  }, []);

  return { data, isDemo };
}
