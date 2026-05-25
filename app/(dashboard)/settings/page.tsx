"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Settings, RefreshCw, ChevronDown } from "lucide-react";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { AIModel, fetchAvailableModels } from "@/lib/api";
import { saveModelConfig, loadModelConfig, ModelConfig } from "@/lib/store";

export default function SettingsPage() {
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [current, setCurrent] = useState<ModelConfig | null>(null);

  useEffect(() => {
    fetchAvailableModels().then((m) => {
      setModels(m);
      setLoading(false);
      // Sync display_name from backend — migrates any stale localStorage labels
      // to the canonical "Provider / Model Name" format without changing stored
      // provider IDs or model IDs.
      const stored = loadModelConfig();
      const match = m.find(
        (x) => x.provider === stored.provider && x.model === stored.model,
      );
      if (match) {
        const synced: ModelConfig = { ...stored, display_name: match.display_name };
        saveModelConfig(synced);
        setCurrent(synced);
      } else {
        setCurrent(stored);
      }
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = models.find(
      (m) => `${m.provider}::${m.model}` === e.target.value,
    );
    if (!selected) return;

    const config: ModelConfig = {
      provider: selected.provider,
      model: selected.model,
      display_name: selected.display_name,
    };
    saveModelConfig(config);
    setCurrent(config);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const selectedValue = current ? `${current.provider}::${current.model}` : "";

  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="Settings" subtitle="System configuration" />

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
              <label htmlFor="model-select" className="text-sm font-semibold text-gray-700">
                AI Model
              </label>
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
              <div className="relative">
                <select
                  id="model-select"
                  value={selectedValue}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-gray-800 shadow-sm transition-all hover:border-gray-300 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  {models.map((m) => (
                    <option key={`${m.provider}::${m.model}`} value={`${m.provider}::${m.model}`}>
                      {m.display_name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
            )}
          </div>

          {/* Current Active Model */}
          {current && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl border border-gray-200/60 bg-white p-5"
            >
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Current Active Model
              </p>
              <p className="text-sm font-semibold text-brand-600">
                {current.display_name}
              </p>
              <p className="text-[10px] text-gray-400 mt-1 font-mono">{current.model}</p>
              <p className="text-xs text-gray-400 mt-3">
                All future analyses will use this model.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
 