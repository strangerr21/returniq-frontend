"use client";

import { motion } from "framer-motion";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { InsightCards } from "@/components/insights/InsightCards";
import { RecommendationCards } from "@/components/insights/RecommendationCards";
import { useAnalysis } from "@/hooks/useAnalysis";
import { Badge } from "@/components/ui/badge";
import { Brain, Upload, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function InsightsPage() {
  const { data, isDemo } = useAnalysis();

  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="AI Insights" subtitle="Intelligence-driven recommendations" />

      <div className="p-6 lg:p-8 space-y-6 max-w-5xl">
        {isDemo && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between rounded-2xl border border-brand-100 bg-gradient-to-r from-brand-50/80 to-white px-5 py-3.5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100">
                <Brain className="h-4 w-4 text-brand-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Viewing sample AI insights
                </p>
                <p className="text-xs text-gray-500">
                  Upload your data for personalized operational intelligence
                </p>
              </div>
            </div>
            <Link
              href="/upload"
              className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-medium text-white hover:bg-brand-500 transition-colors shadow-sm"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Data
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        )}

        {/* Insights Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <InsightCards insights={data.insights} />
        </motion.div>

        {/* Recommendations Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <RecommendationCards recommendations={data.recommendations} />
        </motion.div>
      </div>
    </div>
  );
}
