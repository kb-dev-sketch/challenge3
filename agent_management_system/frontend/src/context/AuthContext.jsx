import { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api";

const AuthContext = createContext(null);

const STORAGE_KEY = "agent_desk_session";

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);

  useEffect(() => {
    if (session) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [session]);

  const login = async (email, password) => {
    const data = await authApi.login({ email, password });
    if (!data.token) {
      throw new Error(data.message || "Login failed");
    }
    setSession({ token: data.token, user: data.user });
    return data;
  };

  const register = async (email, password) => {
    return authApi.register({ email, password });
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // backend logout is stateless anyway
    }
    setSession(null);
  };

  const value = {
    user: session?.user ?? null,
    token: session?.token ?? null,
    isLoggedIn: Boolean(session?.token),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth outside provider");
  return ctx;
}
