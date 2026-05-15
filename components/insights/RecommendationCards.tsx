"use client";

import { motion } from "framer-motion";
import { Recommendation } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, ArrowUpRight, Zap, Target } from "lucide-react";

interface RecommendationCardsProps {
  recommendations: Recommendation[];
}

const PRIORITY_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };

export function RecommendationCards({
  recommendations,
}: RecommendationCardsProps) {
  const sorted = [...recommendations].sort(
    (a, b) => (PRIORITY_ORDER[a.priority] ?? 3) - (PRIORITY_ORDER[b.priority] ?? 3)
  );
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 border border-amber-100">
            <Target className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Action Plan</h2>
            <p className="text-[11px] text-gray-400">AI-prioritized operational recommendations</p>
          </div>
        </div>
        <span className="text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
          {recommendations.length} actions
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {sorted.map((rec, i) => (
          <motion.div
            key={rec.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-gray-200/60 bg-white p-5 hover:border-gray-300/80 transition-all duration-200 cursor-pointer group hover-lift"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 border border-brand-100 group-hover:bg-brand-100 transition-colors">
                <Zap className="h-4 w-4 text-brand-600" />
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    rec.priority === "high"
                      ? "high"
                      : rec.priority === "medium"
                      ? "medium"
                      : "low"
                  }
                >
                  {rec.priority}
                </Badge>
                <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
              </div>
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-1.5 tracking-tight">
              {rec.title}
            </h3>
            <p className="text-[12px] text-gray-500 leading-relaxed">
              {rec.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
