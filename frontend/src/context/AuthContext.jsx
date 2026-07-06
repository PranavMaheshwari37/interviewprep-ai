import { createContext, useContext, useEffect, useMemo, useState } from "react";

import * as authApi from "../api/authApi.js";
import { clearToken, getToken, setToken } from "../utils/tokenStorage.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      if (!getToken()) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await authApi.getMe();
        setUser(currentUser);
      } catch {
        clearToken();
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function signIn(email, password) {
    const response = await authApi.login({ email, password });
    setToken(response.access_token);
    setUser(response.user);
    return response.user;
  }

  async function signUp(email, password) {
    const response = await authApi.register({ email, password });
    setToken(response.access_token);
    setUser(response.user);
    return response.user;
  }

  function signOut() {
    clearToken();
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, loading, authenticated: Boolean(user), signIn, signUp, signOut }),
    [user, loading]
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
