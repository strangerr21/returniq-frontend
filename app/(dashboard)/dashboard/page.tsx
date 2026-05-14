"use client";

import { motion } from "framer-motion";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { OverviewCards } from "@/components/dashboard/OverviewCards";
import { ComplaintChart } from "@/components/dashboard/ComplaintChart";
import { SentimentPieChart } from "@/components/dashboard/SentimentPieChart";
import { ProblematicSKUs } from "@/components/dashboard/ProblematicSKUs";
import { ReturnReasonChart } from "@/components/dashboard/ReturnReasonChart";
import { ExecutiveSummary } from "@/components/dashboard/ExecutiveSummary";
import { RevenueImpactCard } from "@/components/dashboard/RevenueImpactCard";
import { SKUIntelligenceTable } from "@/components/dashboard/SKUIntelligenceTable";
import { SentimentTrendChart, IssueVelocityChart } from "@/components/dashboard/TrendCharts";
import { AnalysisQualityCard } from "@/components/dashboard/AnalysisQualityCard";
import { useAnalysis } from "@/hooks/useAnalysis";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Upload, Brain, Shield, AlertTriangle, Info } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const { data, isDemo } = useAnalysis();

  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="Dashboard" subtitle="AI Operational Intelligence" />

      <div className="p-6 lg:p-8 space-y-6">
        {/* Demo Banner */}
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
                  Viewing sample intelligence data
                </p>
                <p className="text-xs text-gray-500">
                  Upload your CSV or Excel file to see real AI-powered analysis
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

        {/* AI Executive Summary — Hero Section */}
        {data.executive_summary && (
          <motion.div {...fadeUp} transition={{ duration: 0.4 }}>
            <ExecutiveSummary data={data.executive_summary} />
          </motion.div>
        )}

        {/* KPI Overview Cards */}
        <motion.div {...fadeUp} transition={{ delay: 0.05, duration: 0.4 }}>
          <OverviewCards data={data} />
        </motion.div>

        {/* Data Availability Notices */}
        {!isDemo && data.data_availability && (
          (!data.data_availability.has_refund_amount || !data.data_availability.has_date) && (
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.08, duration: 0.4 }}
              className="rounded-xl border border-amber-100 bg-amber-50/30 px-5 py-3.5"
            >
              <div className="flex items-start gap-3">
                <Info className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-amber-700">
                  {!data.data_availability.has_refund_amount && (
                    <span>Revenue analytics estimated — <span className="font-mono">refund_amount</span> not provided</span>
                  )}
                  {!data.data_availability.has_date && (
                    <span>Historical trends approximated — no <span className="font-mono">date</span> column provided</span>
                  )}
                </div>
              </div>
            </motion.div>
          )
        )}

        {/* Revenue Impact + Sentiment — Asymmetric Layout */}
        <div className="grid lg:grid-cols-5 gap-6">
          {data.revenue_impact && (
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="lg:col-span-3"
            >
              <RevenueImpactCard data={data.revenue_impact} />
            </motion.div>
          )}
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="lg:col-span-2"
          >
            <SentimentPieChart data={data.sentiment_distribution} />
          </motion.div>
        </div>

        {/* Complaint Categories + Problematic Products */}
        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="lg:col-span-2"
          >
            <ComplaintChart data={data.category_breakdown} />
          </motion.div>
          <motion.div {...fadeUp} transition={{ delay: 0.25, duration: 0.4 }}>
            <ProblematicSKUs data={data.problematic_skus} />
          </motion.div>
        </div>

        {/* Return Reasons + Trend Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div {...fadeUp} transition={{ delay: 0.3, duration: 0.4 }}>
            <ReturnReasonChart data={data.return_reason_frequency} />
          </motion.div>
          {data.trend_data && (
            <motion.div {...fadeUp} transition={{ delay: 0.35, duration: 0.4 }}>
              <SentimentTrendChart data={data.trend_data} />
            </motion.div>
          )}
        </div>

        {/* SKU Intelligence + Issue Velocity */}
        <div className="grid lg:grid-cols-2 gap-6">
          {data.sku_intelligence && data.sku_intelligence.length > 0 && (
            <motion.div {...fadeUp} transition={{ delay: 0.4, duration: 0.4 }}>
              <SKUIntelligenceTable data={data.sku_intelligence} />
            </motion.div>
          )}
          {data.trend_data && (
            <motion.div {...fadeUp} transition={{ delay: 0.45, duration: 0.4 }}>
              <IssueVelocityChart data={data.trend_data} />
            </motion.div>
          )}
        </div>

        {/* Analysis Quality */}
        {data.analysis_quality && (
          <motion.div {...fadeUp} transition={{ delay: 0.5, duration: 0.4 }}>
            <AnalysisQualityCard data={data.analysis_quality} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
