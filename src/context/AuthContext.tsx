import { createContext, useContext, useState, ReactNode } from "react";
import type { Employee } from "@/mock-data/types";
import { employees } from "@/mock-data/data";

interface HRUser { email: string; name: string; }

interface AuthValue {
  hrUser: HRUser | null;
  loginHR: (email: string, password: string) => Promise<boolean>;
  logoutHR: () => void;

  kioskEmployee: Employee | null;
  loginKiosk: (badgeId: string) => Promise<Employee | null>;
  logoutKiosk: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [hrUser, setHrUser] = useState<HRUser | null>(null);
  const [kioskEmployee, setKioskEmployee] = useState<Employee | null>(null);

  const loginHR = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 600));
    if (email && password.length >= 3) {
      setHrUser({ email, name: "Leïla Mansouri" });
      return true;
    }
    return false;
  };

  const loginKiosk = async (badgeId: string) => {
    await new Promise(r => setTimeout(r, 500));
    const emp = employees.find(e => e.badgeId.toLowerCase() === badgeId.trim().toLowerCase());
    if (emp) setKioskEmployee(emp);
    return emp ?? null;
  };

  return (
    <AuthContext.Provider value={{
      hrUser, loginHR, logoutHR: () => setHrUser(null),
      kioskEmployee, loginKiosk, logoutKiosk: () => setKioskEmployee(null),
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
