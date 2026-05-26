import React, { createContext, useContext, useEffect, useState } from "react";
import { Admin, getAdminToken, setAdminToken } from "../api/client";

const Ctx = createContext(null);

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!getAdminToken()) {
        setLoading(false);
        return;
      }
      try {
        const me = await Admin.me();
        if (!cancelled) setUser(me);
      } catch {
        setAdminToken(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (email, password) => {
    const { token, email: e } = await Admin.login(email, password);
    setAdminToken(token);
    setUser({ email: e });
  };

  const logout = () => {
    setAdminToken(null);
    setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, login, logout, loading }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAdminAuth = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
};
