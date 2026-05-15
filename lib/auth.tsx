"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// ── Storage key ──────────────────────────────────────────────────────────────
const SESSION_KEY = "returniq_auth_v1";

// ── Types ─────────────────────────────────────────────────────────────────────
interface StoredSession {
  authenticated: true;
  /** Non-security fingerprint — used to invalidate stale sessions when env
   *  credentials change (e.g. password rotation). */
  fingerprint: string;
}

export interface AuthContextValue {
  isAuthenticated: boolean;
  /** True only during the initial localStorage hydration tick. */
  isLoading: boolean;
  login: (
    username: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

// ── Context ───────────────────────────────────────────────────────────────────
const AuthContext = createContext<AuthContextValue | null>(null);

// ── Helpers ───────────────────────────────────────────────────────────────────
function getEnvCreds() {
  return {
    username: process.env.NEXT_PUBLIC_AUTH_USERNAME ?? "",
    password: process.env.NEXT_PUBLIC_AUTH_PASSWORD ?? "",
  };
}

/** Deterministic string used only to detect stale sessions — not security. */
function buildFingerprint(u: string, p: string): string {
  return btoa(`${u}::${p}`);
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  /** Restore session from localStorage on mount. */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const session: StoredSession = JSON.parse(raw);
        const { username, password } = getEnvCreds();
        const valid =
          session.authenticated &&
          session.fingerprint === buildFingerprint(username, password);
        if (valid) {
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(
    async (
      username: string,
      password: string
    ): Promise<{ success: boolean; error?: string }> => {
      const { username: envUser, password: envPass } = getEnvCreds();

      if (!envUser || !envPass) {
        return {
          success: false,
          error:
            "Authentication is not configured. Contact your administrator.",
        };
      }

      // Simulate a realistic network delay for a polished UX feel.
      await new Promise((r) => setTimeout(r, 650));

      if (username.trim() === envUser && password === envPass) {
        const session: StoredSession = {
          authenticated: true,
          fingerprint: buildFingerprint(envUser, envPass),
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        setIsAuthenticated(true);
        return { success: true };
      }

      return { success: false, error: "Invalid username or password." };
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>.");
  return ctx;
}
