"use client";

import { motion } from "framer-motion";
import { TopNavbar } from "@/components/layout/TopNavbar";
import {
  Upload,
  Brain,
  BarChart3,
  Target,
  FileSpreadsheet,
  Cpu,
  TrendingUp,
  Shield,
  Layers,
  Zap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Review Data",
    color: "brand",
    description:
      "Upload your product review data in CSV or Excel format. ReturnIQ supports Shopify exports, Amazon seller reports, and custom review datasets.",
    details: [
      "CSV and XLSX/XLS file formats",
      "Smart column detection with fuzzy matching",
      "Multi-sheet Excel support",
      "Handles messy enterprise data gracefully",
    ],
  },
  {
    step: "02",
    icon: Cpu,
    title: "AI Analysis Engine",
    color: "violet",
    description:
      "Every review is analyzed by our AI engine to extract sentiment, issue classification, severity scoring, and complaint clustering.",
    details: [
      "Sentiment analysis (positive, neutral, negative)",
      "Issue classification across 8 categories",
      "Severity scoring (low, medium, high)",
      "Anomaly and pattern detection",
    ],
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Operational Intelligence",
    color: "emerald",
    description:
      "AI-generated insights are aggregated into actionable operational intelligence — SKU risk scores, trend analytics, revenue leakage estimation, and complaint frequency tracking.",
    details: [
      "SKU-level risk scoring",
      "Trend analysis and issue velocity",
      "Revenue leakage estimation",
      "Complaint frequency preservation",
    ],
  },
  {
    step: "04",
    icon: Target,
    title: "Action Recommendations",
    color: "amber",
    description:
      "Based on the analysis, ReturnIQ generates prioritized action recommendations — supplier audits, packaging fixes, sizing improvements, and operational actions.",
    details: [
      "Prioritized by severity and impact",
      "Category-specific recommendations",
      "Supplier and logistics actions",
      "Sizing and quality interventions",
    ],
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; lightBg: string }> = {
  brand: { bg: "bg-brand-50", border: "border-brand-100", text: "text-brand-600", lightBg: "bg-brand-50/40" },
  violet: { bg: "bg-violet-50", border: "border-violet-100", text: "text-violet-600", lightBg: "bg-violet-50/40" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-600", lightBg: "bg-emerald-50/40" },
  amber: { bg: "bg-amber-50", border: "border-amber-100", text: "text-amber-600", lightBg: "bg-amber-50/40" },
};

const capabilities = [
  { icon: Brain, title: "AI Sentiment Analysis", desc: "Deep learning models classify every review by sentiment and severity." },
  { icon: Layers, title: "Issue Clustering", desc: "Related complaints are grouped to surface systemic patterns." },
  { icon: Shield, title: "SKU Risk Scoring", desc: "Products are scored by return risk to prioritize investigations." },
  { icon: Zap, title: "Real-Time Processing", desc: "Async batch processing handles large uploads without blocking." },
  { icon: FileSpreadsheet, title: "Smart Data Ingestion", desc: "Fuzzy column mapping, multi-sheet Excel, and encoding detection." },
  { icon: BarChart3, title: "Executive Dashboards", desc: "Visual intelligence with charts, trends, and KPI tracking." },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="How It Works" subtitle="Platform overview" />

      <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-12">
        {/* Hero */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            From Raw Reviews to{" "}
            <span className="gradient-text">Operational Intelligence</span>
          </h1>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            ReturnIQ transforms messy product review data into AI-powered insights that drive
            operational decisions. Here&apos;s how the platform works, end to end.
          </p>
        </motion.div>

        {/* Workflow Steps */}
        <div className="space-y-6">
          {steps.map((step, idx) => {
            const colors = colorMap[step.color];
            return (
              <motion.div
                key={step.step}
                {...fadeUp}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="rounded-2xl border border-gray-200/60 bg-white p-6 lg:p-8 hover:border-gray-300/80 transition-all group"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Step number + icon */}
                  <div className="flex items-center gap-4 lg:flex-col lg:items-center lg:min-w-[80px]">
                    <span className="text-3xl font-black text-gray-200 tracking-tighter">
                      {step.step}
                    </span>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors.bg} border ${colors.border}`}>
                      <step.icon className={`h-5 w-5 ${colors.text}`} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-center gap-2 text-xs text-gray-600">
                          <CheckCircle2 className={`h-3.5 w-3.5 ${colors.text} flex-shrink-0`} />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Connector line */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex justify-center mt-4">
                    <ArrowRight className="h-4 w-4 text-gray-300 rotate-90" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Capabilities Grid */}
        <motion.div
          {...fadeUp}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="space-y-6"
        >
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Platform Capabilities</h2>
            <p className="text-sm text-gray-500 mt-1">Enterprise-grade features built for operational teams</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap, idx) => (
              <motion.div
                key={cap.title}
                {...fadeUp}
                transition={{ delay: 0.5 + idx * 0.05, duration: 0.3 }}
                className="rounded-xl border border-gray-200/60 bg-white p-5 hover:border-gray-300/80 hover-lift transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 border border-brand-100 mb-3">
                  <cap.icon className="h-4.5 w-4.5 text-brand-600" />
                </div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">{cap.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          {...fadeUp}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="text-center py-6"
        >
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-500 transition-colors shadow-sm"
          >
            <Upload className="h-4 w-4" />
            Get Started — Upload Your Data
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
