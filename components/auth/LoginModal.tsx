"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Eye, EyeOff, Loader2, Sparkles, X } from "lucide-react";
import { useAuth } from "@/lib/auth";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const isAuthConfigured =
  !!process.env.NEXT_PUBLIC_AUTH_USERNAME &&
  !!process.env.NEXT_PUBLIC_AUTH_PASSWORD;

export function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const usernameRef = useRef<HTMLInputElement>(null);

  // Focus + reset when modal opens
  useEffect(() => {
    if (isOpen) {
      setError(null);
      setUsername("");
      setPassword("");
      setShowPassword(false);
      setTimeout(() => usernameRef.current?.focus(), 80);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isLoading) onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, isLoading, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password || isLoading) return;

    setError(null);
    setIsLoading(true);
    const result = await login(username, password);
    setIsLoading(false);

    if (result.success) {
      onSuccess?.();
    } else {
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm"
            onClick={() => !isLoading && onClose()}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-sm rounded-2xl border border-gray-200/80 bg-white p-8 shadow-2xl shadow-black/[0.08]">
              {/* Header */}
              <div className="mb-7 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-100 bg-brand-50">
                    <Image
                      src="/logo/logo-main.svg"
                      alt="ReturnIQ"
                      width={18}
                      height={18}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold tracking-tight text-gray-900">
                      Return<span className="text-brand-500">IQ</span>
                    </p>
                    <div className="mt-0.5 flex items-center gap-1">
                      <Sparkles className="h-2.5 w-2.5 text-brand-400" />
                      <p className="text-[10px] font-medium tracking-wide text-gray-400">
                        OPERATIONAL INTELLIGENCE
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => !isLoading && onClose()}
                  disabled={isLoading}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 disabled:opacity-40"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Title */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold tracking-tight text-gray-900">
                  Sign in to your workspace
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Access your AI-powered return intelligence.
                </p>
              </div>

              {/* Config warning */}
              {!isAuthConfigured && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
                  <p className="text-xs leading-relaxed text-amber-700">
                    Auth credentials not configured. Set{" "}
                    <code className="rounded bg-amber-100 px-1 font-mono">
                      NEXT_PUBLIC_AUTH_USERNAME
                    </code>{" "}
                    and{" "}
                    <code className="rounded bg-amber-100 px-1 font-mono">
                      NEXT_PUBLIC_AUTH_PASSWORD
                    </code>{" "}
                    in your environment.
                  </p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Username
                  </label>
                  <input
                    ref={usernameRef}
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError(null);
                    }}
                    placeholder="Enter your username"
                    autoComplete="username"
                    disabled={isLoading}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError(null);
                      }}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={isLoading}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-2.5 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      tabIndex={-1}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error message */}
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5"
                    >
                      <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 text-red-500" />
                      <p className="text-xs text-red-600">{error}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={
                    isLoading ||
                    !username.trim() ||
                    !password ||
                    !isAuthConfigured
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/20 transition-all hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in…
                    </>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>

              {/* Footer */}
              <p className="mt-5 text-center text-[11px] text-gray-400">
                Your data stays private and secure.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
