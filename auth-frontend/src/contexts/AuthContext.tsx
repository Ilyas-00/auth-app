'use client'

import { authService } from "@/services/authService";
import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

interface AuthContextType {
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  roles: string[];
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const newToken = await authService.refreshToken();
        setToken(newToken);
        localStorage.setItem("access_token", newToken);

        const decoded: any = jwtDecode(newToken);
        const extractedRoles = decoded.realm_access?.roles ?? [];
        setRoles(extractedRoles);
      } catch (error) {
        setToken(null);
        setRoles([]);
        localStorage.removeItem("access_token");
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (username: string, password: string) => {
    const newToken = await authService.login(username, password);
    setToken(newToken);
    localStorage.setItem("access_token", newToken);

    const decoded: any = jwtDecode(newToken);
    const extractedRoles = decoded.realm_access?.roles ?? [];
    setRoles(extractedRoles);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setToken(null);
      setRoles([]);
      localStorage.removeItem("access_token");
    }
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{ token, login, logout, isAuthenticated, roles, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};