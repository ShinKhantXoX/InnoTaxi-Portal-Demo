import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  email: string;
  name: string;
  role: string;
  avatar: string;
  loginAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_USERS: Record<string, { password: string; user: Omit<User, "loginAt"> }> = {
  "admin@innotaxi.com": {
    password: "admin123",
    user: {
      email: "admin@innotaxi.com",
      name: "John Doe",
      role: "Admin",
      avatar: "",
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("innotaxi_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 1200));

    const demoUser = DEMO_USERS[email];
    if (demoUser && demoUser.password === password) {
      const userData: User = {
        ...demoUser.user,
        loginAt: new Date().toISOString(),
      };
      localStorage.setItem("innotaxi_user", JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("innotaxi_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
