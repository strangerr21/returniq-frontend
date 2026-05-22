"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Cpu, Check, Settings, RefreshCw } from "lucide-react";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { cn } from "@/lib/utils";
import { AIModel, fetchAvailableModels } from "@/lib/api";
import { saveModelConfig, loadModelConfig, ModelConfig } from "@/lib/store";

const MODEL_ICONS: Record<string, typeof Brain> = {
  hf: Brain,
  bedrock: Cpu,
};

export default function SettingsPage() {
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [current, setCurrent] = useState<ModelConfig | null>(null);

  useEffect(() => {
    setCurrent(loadModelConfig());
    fetchAvailableModels().then((m) => {
      setModels(m);
      setLoading(false);
    });
  }, []);

  const handleSelect = (m: AIModel) => {
    const config: ModelConfig = {
      provider: m.provider,
      model: m.model,
      display_name: m.display_name,
    };
    saveModelConfig(config);
    setCurrent(config);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const isSelected = (m: AIModel) =>
    current?.provider === m.provider && current?.model === m.model;

  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="Settings" subtitle="AI configuration" />

      <div className="p-6 lg:p-8 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 border border-brand-100">
                <Settings className="h-4 w-4 text-brand-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">AI Configuration</h2>
            </div>
            <p className="text-sm text-gray-400 pl-11">
              Select the AI model used for all review analysis. The selection persists across sessions.
            </p>
          </div>

          {/* Model Selection Card */}
          <div className="rounded-2xl border border-gray-200/60 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-700">Active Model</p>
              {saved && (
                <motion.span
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium"
                >
                  <Check className="h-3.5 w-3.5" />
                  Saved
                </motion.span>
              )}
            </div>

            {loading ? (
              <div className="flex items-center gap-2 text-xs text-gray-400 py-4">
                <RefreshCw className="h-4 w-4 animate-spin" />
                Loading available models...
              </div>
            ) : models.length === 0 ? (
              <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4 text-xs text-amber-700">
                No models available. Ensure <span className="font-mono font-semibold">HF_TOKEN</span> is set in the backend environment and the server is running.
              </div>
            ) : (
              <div className="space-y-2">
                {models.map((m) => {
                  const selected = isSelected(m);
                  const Icon = MODEL_ICONS[m.provider] || Brain;
                  return (
                    <motion.button
                      key={`${m.provider}-${m.model}`}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSelect(m)}
                      className={cn(
                        "relative w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                        selected
                          ? "border-brand-300 bg-brand-50/40 ring-1 ring-brand-200"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50/50"
                      )}
                    >
                      <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl flex-shrink-0",
                        selected
                          ? "bg-brand-100 border border-brand-200"
                          : "bg-gray-50 border border-gray-100"
                      )}>
                        <Icon className={cn(
                          "h-5 w-5",
                          selected ? "text-brand-600" : "text-gray-400"
                        )} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          "text-sm font-semibold",
                          selected ? "text-brand-700" : "text-gray-800"
                        )}>
                          {m.display_name}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{m.description}</p>
                        <p className="text-[10px] text-gray-300 mt-1 font-mono">{m.model}</p>
                      </div>
                      <div className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all flex-shrink-0",
                        selected
                          ? "bg-brand-500 border-brand-500"
                          : "border-gray-300"
                      )}>
                        {selected && <Check className="h-3 w-3 text-white" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Current config info */}
          {current && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl border border-gray-200/60 bg-white p-4 flex items-center gap-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-100 flex-shrink-0">
                <Check className="h-4 w-4 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-700">
                  All uploads will use: <span className="text-brand-600">{current.display_name}</span>
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{current.model}</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
