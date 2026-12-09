"use client";
import { createContext, useCallback, useContext, useState } from "react";

const AuthContext = createContext(null);

// Holds the logged-in user (name, email, cash) for every page.
export function AuthProvider({ initialUser, children }) {
  const [user, setUser] = useState(initialUser);

  const refreshUser = useCallback(async () => {
    const res = await fetch("/api/me", { cache: "no-store" });
    if (res.ok) setUser(await res.json());
  }, []);

  return <AuthContext.Provider value={{ user, refreshUser }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
