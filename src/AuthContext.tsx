import React, { createContext, useEffect, useState, type ReactNode } from "react";
import { decodeToken } from "./jwt";

type AuthContextType = {
  claims: string[];
  logout: () => void;
  login: (token: string) => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType>({
  claims: [],
  logout: () => {},
  login: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [claims, setClaims] = useState<string[]>([]);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  // Whenever the token changes, decode it and update claims
  useEffect(() => {
    if (token) {
      const decoded = decodeToken(token) as Record<string, string>;
      if (decoded) {
        const permissions = Object.keys(decoded).filter((k) => decoded[k] === "true");
        setClaims(permissions);
      }
    } else {
      setClaims([]);
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null); // triggers useEffect and clears claims
  };

  const login = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setToken(newToken); // triggers useEffect and updates claims
  };

  return (
    <AuthContext.Provider value={{ claims, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
};
