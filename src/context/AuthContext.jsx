import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sipemas_user")) || null; } catch { return null; }
  });
  const [admin, setAdmin] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sipemas_admin")) || null; } catch { return null; }
  });

  const loginUser = useCallback((token, userData) => {
    localStorage.setItem("sipemas_token", token);
    localStorage.setItem("sipemas_user", JSON.stringify(userData));
    setUser(userData);
  }, []);

  const loginAdmin = useCallback((token, adminData) => {
    localStorage.setItem("sipemas_token", token);
    localStorage.setItem("sipemas_admin", JSON.stringify(adminData));
    setAdmin(adminData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("sipemas_token");
    localStorage.removeItem("sipemas_user");
    localStorage.removeItem("sipemas_admin");
    setUser(null);
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, admin, loginUser, loginAdmin, logout, isLoggedIn: !!user, isAdmin: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus digunakan di dalam AuthProvider");
  return ctx;
}
