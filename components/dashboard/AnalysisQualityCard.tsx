"use client";

import { AnalysisQuality as AnalysisQualityType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, AlertCircle, XCircle } from "lucide-react";

interface AnalysisQualityCardProps {
  data: AnalysisQualityType;
}

export function AnalysisQualityCard({ data }: AnalysisQualityCardProps) {
  const qualityLevel =
    data.success_rate >= 90 ? "high" : data.success_rate >= 70 ? "medium" : "low";

  const qualityLabel =
    data.success_rate >= 90
      ? "Excellent"
      : data.success_rate >= 70
      ? "Good"
      : "Needs Attention";

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gray-400" />
            <CardTitle className="text-sm">Analysis Quality</CardTitle>
          </div>
          <Badge
            variant={
              qualityLevel === "high"
                ? "low"
                : qualityLevel === "medium"
                ? "medium"
                : "high"
            }
          >
            {qualityLabel} — {data.success_rate}%
          </Badge>
        </div>
      </CardHeader>

      <div className="grid grid-cols-4 gap-3">
        <div className="rounded-lg bg-gray-50 border border-gray-200 p-2.5 text-center">
          <p className="text-[10px] text-gray-500 uppercase">Total</p>
          <p className="text-lg font-bold text-gray-900">{data.total_analyzed}</p>
        </div>
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-center">
          <p className="text-[10px] text-emerald-600 uppercase">Success</p>
          <p className="text-lg font-bold text-emerald-600">{data.successful}</p>
        </div>
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 text-center">
          <p className="text-[10px] text-amber-600 uppercase">Fallback</p>
          <p className="text-lg font-bold text-amber-600">{data.fallback}</p>
        </div>
        <div className="rounded-lg bg-red-50 border border-red-200 p-2.5 text-center">
          <p className="text-[10px] text-red-600 uppercase">Failed</p>
          <p className="text-lg font-bold text-red-600">{data.failed}</p>
        </div>
      </div>

      {/* Quality Bar */}
      <div className="mt-3">
        <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden flex">
          {data.successful > 0 && (
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{
                width: `${(data.successful / data.total_analyzed) * 100}%`,
              }}
            />
          )}
          {data.fallback > 0 && (
            <div
              className="h-full bg-amber-500 transition-all duration-500"
              style={{
                width: `${(data.fallback / data.total_analyzed) * 100}%`,
              }}
            />
          )}
          {data.failed > 0 && (
            <div
              className="h-full bg-red-500 transition-all duration-500"
              style={{
                width: `${(data.failed / data.total_analyzed) * 100}%`,
              }}
            />
          )}
        </div>
      </div>
    </Card>
  );
}
