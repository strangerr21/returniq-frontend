"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { UploadZone } from "@/components/upload/UploadZone";
import { ModelSelector } from "@/components/upload/ModelSelector";
import { AIProcessingLoader } from "@/components/common/AIProcessingLoader";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useUpload } from "@/hooks/useUpload";
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Brain,
  BarChart3,
  Shield,
  Zap,
  FileSpreadsheet,
  AlertTriangle,
  Info,
} from "lucide-react";

const STAGE_LABELS: Record<string, string> = {
  validating: "Validating file structure",
  detecting: "Detecting columns",
  mapping: "Mapping review fields",
  processing: "Processing review rows",
  analyzing: "Running AI analysis",
  building: "Building operational insights",
};

export default function UploadPage() {
  const { state, result, upload, reset } = useUpload();
  const router = useRouter();
  const [selectedProvider, setSelectedProvider] = useState<string | undefined>();
  const [selectedModel, setSelectedModel] = useState<string | undefined>();

  const handleModelSelect = (provider: string, model: string) => {
    setSelectedProvider(provider);
    setSelectedModel(model);
  };

  const handleUpload = (file: File) => {
    upload(file, selectedProvider, selectedModel);
  };

  const stats = result?.ingestion_stats;
  const avail = result?.data_availability;

  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="Upload & Analyze" subtitle="AI-powered review analysis" />

      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Upload instruction */}
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              Upload Review Data
            </h2>
            <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
              Upload your CSV or Excel file containing product reviews.
              ReturnIQ will analyze every review using AI and generate
              actionable operational intelligence in seconds.
            </p>
          </div>

          {/* Upload Zone */}
          {state.status === "idle" && (
            <>
              <ModelSelector
                selectedProvider={selectedProvider}
                selectedModel={selectedModel}
                onSelect={handleModelSelect}
              />

              <UploadZone onUpload={handleUpload} />

              {/* What You'll Get */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {[
                  { icon: Brain, label: "AI Analysis", desc: "Every review analyzed" },
                  { icon: BarChart3, label: "Dashboard", desc: "Instant visualizations" },
                  { icon: Shield, label: "Risk Detection", desc: "Product risk scoring" },
                  { icon: Zap, label: "Action Plans", desc: "AI recommendations" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-gray-200/60 bg-white p-4 text-center"
                  >
                    <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 border border-brand-100">
                      <item.icon className="h-4 w-4 text-brand-600" />
                    </div>
                    <p className="text-xs font-semibold text-gray-900">{item.label}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                ))}
              </motion.div>

              {/* Required columns hint */}
              <div className="rounded-xl border border-gray-200/60 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 flex-shrink-0 mt-0.5">
                    <Info className="h-4 w-4 text-blue-500" />
                  </div>
                  <div className="text-xs text-gray-500 space-y-1">
                    <p className="font-semibold text-gray-700">Required columns: <span className="font-mono text-blue-600">product</span>, <span className="font-mono text-blue-600">review</span>, <span className="font-mono text-blue-600">rating</span></p>
                    <p>Optional: <span className="text-gray-400">return_reason, refund_amount, order_value, currency, date, supplier, warehouse</span></p>
                    <p className="text-gray-400">Column aliases and fuzzy matching are supported. Shopify, Amazon, and custom exports accepted.</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Processing State — Animated Stages */}
          {(state.status === "uploading" || state.status === "processing") && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-gray-200/60 bg-white p-8 space-y-6"
            >
              <AIProcessingLoader
                message={state.stage ? STAGE_LABELS[state.stage] || "Processing..." : "Uploading your file..."}
              />
              <Progress value={state.progress} />
              <div className="flex items-center justify-center gap-4 text-[11px] text-gray-400 flex-wrap">
                {Object.entries(STAGE_LABELS).map(([key, label], idx) => (
                  <span key={key} className="flex items-center gap-1.5">
                    {idx > 0 && <span className="h-px w-4 bg-gray-200" />}
                    <span className={
                      state.stage === key
                        ? "text-brand-600 font-semibold"
                        : Object.keys(STAGE_LABELS).indexOf(key) < Object.keys(STAGE_LABELS).indexOf(state.stage || "")
                          ? "text-emerald-500 font-medium"
                          : ""
                    }>
                      {label.split(" ").slice(-1)[0]}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Success State — with ingestion diagnostics */}
          {state.status === "complete" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {/* Main success card */}
              <div className="card-alert-success p-8 text-center space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                    Analysis Complete
                  </h3>
                  <p className="text-sm text-gray-500">
                    Your reviews have been analyzed by AI. View your operational intelligence dashboard.
                  </p>
                </div>

                {/* Ingestion Stats Row */}
                {stats && (
                  <div className="flex items-center justify-center gap-6 text-sm">
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900">{stats.rows_uploaded}</p>
                      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Rows Uploaded</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200" />
                    <div className="text-center">
                      <p className="text-lg font-bold text-emerald-600">{stats.rows_valid}</p>
                      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Rows Valid</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200" />
                    <div className="text-center">
                      <p className={`text-lg font-bold ${stats.rows_skipped > 0 ? "text-amber-600" : "text-gray-400"}`}>
                        {stats.rows_skipped}
                      </p>
                      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Rows Skipped</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200" />
                    <div className="text-center">
                      <p className="text-lg font-bold text-brand-600">{stats.rows_analyzed}</p>
                      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Rows Analyzed</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-center gap-3">
                  <Button
                    onClick={() => router.push("/dashboard")}
                    className="gap-2"
                  >
                    View Dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" onClick={() => router.push("/insights")}>
                    View AI Insights
                  </Button>
                </div>
              </div>

              {/* Data Availability Warnings */}
              {avail && (avail.warnings.length > 0 || !avail.has_refund_amount || !avail.has_date) && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="rounded-xl border border-amber-100 bg-amber-50/40 p-4 space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <p className="text-xs font-semibold text-amber-700">Upload Diagnostics</p>
                  </div>
                  <div className="space-y-1.5 text-xs text-amber-600">
                    {!avail.has_refund_amount && (
                      <p>Revenue analytics unavailable because <span className="font-mono font-semibold">refund_amount</span> was not provided.</p>
                    )}
                    {!avail.has_date && (
                      <p>Historical trend analytics unavailable because no <span className="font-mono font-semibold">date</span> column was provided.</p>
                    )}
                    {stats && stats.rows_skipped > 0 && stats.skip_reasons && stats.skip_reasons.length > 0 && (
                      <p>{stats.rows_skipped} row{stats.rows_skipped !== 1 ? "s" : ""} skipped: {stats.skip_reasons.slice(0, 3).join("; ")}.</p>
                    )}
                    {stats && stats.extra_columns_count && stats.extra_columns_count > 0 && (
                      <p>{stats.extra_columns_count} additional column{stats.extra_columns_count !== 1 ? "s" : ""} detected and safely ignored.</p>
                    )}
                    {stats?.selected_sheet && stats?.all_sheets && stats.all_sheets.length > 1 && (
                      <p>Detected {stats.all_sheets.length} sheets — using &quot;{stats.selected_sheet}&quot;.</p>
                    )}
                    {avail.warnings.filter(w =>
                      w.toLowerCase().includes("fuzzy") || w.toLowerCase().includes("duplicate column")
                    ).map((w, i) => (
                      <p key={i}>{w}</p>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Upload another */}
              <div className="text-center">
                <button
                  onClick={reset}
                  className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                >
                  Upload another file
                </button>
              </div>
            </motion.div>
          )}

          {/* Error State */}
          {state.status === "error" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-alert-critical p-8 text-center space-y-6"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 border border-red-200">
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                  Upload Failed
                </h3>
                <p className="text-sm text-red-600 max-w-md mx-auto">{state.error}</p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" onClick={reset}>
                  Try Again
                </Button>
                <a
                  href="/sample_reviews.csv"
                  download
                  className="text-xs text-brand-600 hover:text-brand-700 font-medium"
                >
                  Download sample template
                </a>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
