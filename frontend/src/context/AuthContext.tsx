"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

/* ═══════════════════════════════════════════════════════
   NGO AUTH CONTEXT
   Provides authentication state for FieldMind portal.
   Used by: dashboard/layout.tsx, Sidebar.tsx, FieldMindLogin.tsx
   ═══════════════════════════════════════════════════════ */

interface NGOAuthContextType {
  isNGOLoggedIn: boolean;
  ngoEmail: string;
  loginError: string;
  isLoggingIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const NGOAuthContext = createContext<NGOAuthContextType>({
  isNGOLoggedIn: false,
  ngoEmail: "",
  loginError: "",
  isLoggingIn: false,
  login: async () => false,
  logout: () => {},
});

/**
 * Demo credentials for local development.
 * In production, this would validate against the Python backend API.
 */
const DEMO_CREDENTIALS = {
  email: "admin@nexseva.org",
  password: "nexseva2025",
};

export function NGOAuthProvider({ children }: { children: ReactNode }) {
  const [isNGOLoggedIn, setIsNGOLoggedIn] = useState(false);
  const [ngoEmail, setNgoEmail] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setLoginError("");
    setIsLoggingIn(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Demo authentication — accepts demo credentials or any well-formed email
    if (
      (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) ||
      (email.includes("@") && password.length >= 6)
    ) {
      setIsNGOLoggedIn(true);
      setNgoEmail(email);
      setIsLoggingIn(false);

      // Persist session
      if (typeof window !== "undefined") {
        sessionStorage.setItem("nexseva_ngo_auth", JSON.stringify({ email }));
      }
      return true;
    }

    setLoginError("Invalid credentials. Use admin@nexseva.org / nexseva2025");
    setIsLoggingIn(false);
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsNGOLoggedIn(false);
    setNgoEmail("");
    setLoginError("");
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("nexseva_ngo_auth");
    }
  }, []);

  // Restore session on mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem("nexseva_ngo_auth");
        if (saved) {
          const { email } = JSON.parse(saved);
          setIsNGOLoggedIn(true);
          setNgoEmail(email);
        }
      } catch {
        // Silently ignore corrupt session data
      }
    }
  }, []);

  return (
    <NGOAuthContext.Provider
      value={{ isNGOLoggedIn, ngoEmail, loginError, isLoggingIn, login, logout }}
    >
      {children}
    </NGOAuthContext.Provider>
  );
}

export function useNGOAuth() {
  const context = useContext(NGOAuthContext);
  if (!context) {
    throw new Error("useNGOAuth must be used within an NGOAuthProvider");
  }
  return context;
}
