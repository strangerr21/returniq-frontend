"use client";

import { DashboardData } from "@/types";
import { AnimatedStats } from "@/components/common/AnimatedStats";
import { formatCategory } from "@/lib/utils";
import {
  FileText,
  TrendingDown,
  AlertTriangle,
  DollarSign,
} from "lucide-react";

interface OverviewCardsProps {
  data: DashboardData;
}

export function OverviewCards({ data }: OverviewCardsProps) {
  const isFinancialReal = data.revenue_impact?.is_estimated === false;
  const revenuLabel = isFinancialReal ? "Revenue Leakage" : "Est. Revenue Leakage";

  const cards = [
    {
      key: "total_reviews" as const,
      label: "Total Reviews Analyzed",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
      accentGradient: "from-blue-500 to-blue-400",
    },
    {
      key: "negative_percentage" as const,
      label: "Negative Sentiment",
      icon: TrendingDown,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-100",
      accentGradient: "from-red-500 to-red-400",
    },
    {
      key: "top_complaint_category" as const,
      label: "Top Complaint Category",
      icon: AlertTriangle,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-100",
      accentGradient: "from-amber-500 to-amber-400",
    },
    {
      key: "estimated_refund_impact" as const,
      label: revenuLabel,
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-100",
      accentGradient: "from-emerald-500 to-emerald-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.key}
          className="relative overflow-hidden rounded-2xl border border-gray-200/60 bg-white p-5 hover:border-gray-300/80 transition-all group hover-lift"
        >
          {/* Top accent line */}
          <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${card.accentGradient} opacity-60`} />

          <div className="flex items-start justify-between mb-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.bgColor} border ${card.borderColor}`}
            >
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
            {card.key === "estimated_refund_impact" && (
              <span className={`text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full ${
                isFinancialReal
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  : "bg-amber-50 text-amber-600 border border-amber-100"
              }`}>
                {isFinancialReal ? "Actual" : "Estimated"}
              </span>
            )}
          </div>

          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
            {card.label}
          </p>

          <div className="text-2xl font-bold text-gray-900 tracking-tight">
            {card.key === "total_reviews" && (
              <AnimatedStats value={data.total_reviews} />
            )}
            {card.key === "negative_percentage" && (
              <AnimatedStats
                value={data.negative_percentage}
                suffix="%"
                decimals={1}
              />
            )}
            {card.key === "top_complaint_category" && (
              <span className="text-lg">
                {formatCategory(data.top_complaint_category)}
              </span>
            )}
            {card.key === "estimated_refund_impact" && (
              <AnimatedStats
                value={data.estimated_refund_impact}
                prefix="$"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
