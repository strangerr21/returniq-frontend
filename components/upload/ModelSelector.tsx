"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Cpu, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AIModel, fetchAvailableModels } from "@/lib/api";

interface ModelSelectorProps {
  selectedProvider?: string;
  selectedModel?: string;
  onSelect: (provider: string, model: string) => void;
}

const MODEL_ICONS: Record<string, typeof Brain> = {
  hf: Brain,
  bedrock: Cpu,
};

export function ModelSelector({ selectedProvider, selectedModel, onSelect }: ModelSelectorProps) {
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAvailableModels().then((m) => {
      setModels(m);
      setLoading(false);
      // Auto-select first model if nothing selected
      if (!selectedProvider && m.length > 0) {
        onSelect(m[0].provider, m[0].model);
      }
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200/60 bg-white p-4">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-brand-500" />
          Loading available models...
        </div>
      </div>
    );
  }

  if (models.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-gray-200/60 bg-white p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Brain className="h-4 w-4 text-brand-500" />
        <p className="text-xs font-semibold text-gray-700">AI Model</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {models.map((m) => {
          const isSelected = selectedProvider === m.provider && selectedModel === m.model;
          const Icon = MODEL_ICONS[m.provider] || Brain;
          return (
            <motion.button
              key={`${m.provider}-${m.model}`}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(m.provider, m.model)}
              className={cn(
                "relative flex items-center gap-3 rounded-lg border p-3 text-left transition-all",
                isSelected
                  ? "border-brand-300 bg-brand-50/50 ring-1 ring-brand-200"
                  : "border-gray-200 hover:border-gray-300 hover:bg-gray-50/50"
              )}
            >
              <div className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg",
                isSelected
                  ? "bg-brand-100 border border-brand-200"
                  : "bg-gray-50 border border-gray-100"
              )}>
                <Icon className={cn(
                  "h-4 w-4",
                  isSelected ? "text-brand-600" : "text-gray-400"
                )} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn(
                  "text-xs font-semibold truncate",
                  isSelected ? "text-brand-700" : "text-gray-700"
                )}>
                  {m.display_name}
                </p>
                <p className="text-[10px] text-gray-400 truncate">
                  {m.description}
                </p>
              </div>
              {isSelected && (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500">
                  <Check className="h-3 w-3 text-white" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
