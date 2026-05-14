"use client";

import { motion } from "framer-motion";
import { Insight } from "@/types";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, AlertCircle, Brain, ArrowUpRight } from "lucide-react";

interface InsightCardsProps {
  insights: Insight[];
}

const severityConfig = {
  high: {
    icon: AlertTriangle,
    variant: "high" as const,
    bgClass: "card-alert-critical",
    iconBg: "bg-red-50 border-red-100",
    iconColor: "text-red-600",
  },
  medium: {
    icon: AlertCircle,
    variant: "medium" as const,
    bgClass: "card-alert-warning",
    iconBg: "bg-amber-50 border-amber-100",
    iconColor: "text-amber-600",
  },
  low: {
    icon: Info,
    variant: "low" as const,
    bgClass: "card-alert-success",
    iconBg: "bg-emerald-50 border-emerald-100",
    iconColor: "text-emerald-600",
  },
};

export function InsightCards({ insights }: InsightCardsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 border border-brand-100">
            <Brain className="h-4 w-4 text-brand-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Key Insights</h2>
            <p className="text-[11px] text-gray-400">AI-detected operational patterns</p>
          </div>
        </div>
        <span className="text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
          {insights.length} detected
        </span>
      </div>

      <div className="space-y-3">
        {insights.map((insight, i) => {
          const config = severityConfig[insight.severity];
          const Icon = config.icon;

          return (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`${config.bgClass} p-5 hover-lift cursor-pointer group`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${config.iconBg} flex-shrink-0`}>
                  <Icon className={`h-4 w-4 ${config.iconColor}`} />
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {insight.title}
                      </h3>
                      <Badge variant={config.variant}>{insight.severity}</Badge>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
