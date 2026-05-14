"use client";

import { motion } from "framer-motion";
import { Brain } from "lucide-react";

interface AIProcessingLoaderProps {
  message?: string;
}

export function AIProcessingLoader({
  message = "AI is analyzing your reviews...",
}: AIProcessingLoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6">
      {/* Animated brain icon with orbital rings */}
      <div className="relative flex items-center justify-center">
        {/* Outer pulse ring */}
        <div className="absolute h-24 w-24 rounded-full border border-brand-200/40 animate-pulse-ring" />
        {/* Inner rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute h-20 w-20 rounded-full border border-brand-300/30 border-t-brand-500/60"
        />
        {/* Brain icon */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-white border border-brand-100 shadow-lg shadow-brand-100/40"
        >
          <Brain className="h-7 w-7 text-brand-600" />
        </motion.div>
      </div>

      {/* Message */}
      <div className="text-center space-y-1.5">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-base font-semibold text-gray-900 tracking-tight"
        >
          {message}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-sm text-gray-400"
        >
          Extracting operational intelligence from your data
        </motion.p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.15, 1, 0.15], scale: [0.8, 1.1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
            className="h-1.5 w-1.5 rounded-full bg-brand-500"
          />
        ))}
      </div>
    </div>
  );
}
