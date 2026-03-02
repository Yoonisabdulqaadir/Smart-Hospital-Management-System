import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);
const TOKEN_KEY = "shms_token";
const USER_KEY = "shms_user";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (_error) {
      return null;
    }
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let mounted = true;
    api
      .get("/auth/me")
      .then((response) => {
        if (!mounted) return;
        setUser(response.data.data.user);
        localStorage.setItem(USER_KEY, JSON.stringify(response.data.data.user));
      })
      .catch(() => {
        if (!mounted) return;
        setToken("");
        setUser(null);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [token]);

  const login = async ({ email, password }) => {
    const response = await api.post("/auth/login", { email, password });
    const loginToken = response.data.data.token;
    const loginUser = response.data.data.user;

    setToken(loginToken);
    setUser(loginUser);
    localStorage.setItem(TOKEN_KEY, loginToken);
    localStorage.setItem(USER_KEY, JSON.stringify(loginUser));
    return loginUser;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (_error) {
      // no-op: client state still has to be cleared
    }
    setToken("");
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      login,
      logout
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
