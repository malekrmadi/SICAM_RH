import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { useEffect } from "react";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  CalendarDays,
  MessageSquareWarning,
  MoreHorizontal,
  Users,
  LogOut,
} from "lucide-react";
import { SicamLogo } from "@/components/SicamLogo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { RequestType } from "@/mock-data/types";

const HRLayout = () => {
  const { hrUser, logoutHR } = useAuth();
  const { requests } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hrUser) navigate("/hr/login", { replace: true });
  }, [hrUser, navigate]);
  if (!hrUser) return null;

  const countByType = (t: RequestType) =>
    requests.filter((r) => r.type === t && (r.status === "En attente" || r.status === "En cours")).length;

  const requestNav: { to: string; label: string; icon: any; type: RequestType }[] = [
    { to: "/hr/payslips", label: "Fiches de paie", icon: FileText, type: "Fiche de paie" },
    { to: "/hr/certificates", label: "Attestations", icon: Briefcase, type: "Attestation de travail" },
    { to: "/hr/leaves", label: "Congés", icon: CalendarDays, type: "Demande de congé" },
    { to: "/hr/claims", label: "Réclamations", icon: MessageSquareWarning, type: "Réclamation" },
    { to: "/hr/others", label: "Autres demandes", icon: MoreHorizontal, type: "Autre" },
  ];

  const itemClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
      isActive
        ? "bg-sidebar-primary text-sidebar-primary-foreground"
        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
    );

  return (
    <div className="min-h-screen flex bg-background">
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border">
        <div className="p-5 border-b border-sidebar-border">
          <SicamLogo className="[&_.text-muted-foreground]:text-sidebar-foreground/60" />
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <NavLink to="/hr" end className={itemClass}>
            <LayoutDashboard className="h-4 w-4" />
            Tableau de bord
          </NavLink>

          <div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-sidebar-foreground/40">
            Demandes
          </div>
          {requestNav.map((item) => {
            const c = countByType(item.type);
            return (
              <NavLink key={item.to} to={item.to} className={itemClass}>
                <item.icon className="h-4 w-4" />
                <span className="flex-1">{item.label}</span>
                {c > 0 && (
                  <span className="inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                    {c}
                  </span>
                )}
              </NavLink>
            );
          })}

          <div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-sidebar-foreground/40">
            Organisation
          </div>
          <NavLink to="/hr/employees" className={itemClass}>
            <Users className="h-4 w-4" />
            Employés
          </NavLink>
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <div className="px-3 py-2 mb-2">
            <div className="text-sm font-medium">{hrUser.name}</div>
            <div className="text-xs text-sidebar-foreground/60 truncate">{hrUser.email}</div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={() => {
              logoutHR();
              navigate("/");
            }}
          >
            <LogOut className="h-4 w-4 mr-2" /> Déconnexion
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default HRLayout;
