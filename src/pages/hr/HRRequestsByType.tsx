import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import { Search, FileText, Briefcase, CalendarDays, MessageSquareWarning, MoreHorizontal, ChevronRight } from "lucide-react";
import type { RequestType } from "@/mock-data/types";

const META: Record<RequestType, { icon: any; desc: string; color: string }> = {
  "Fiche de paie": { icon: FileText, desc: "Bulletins de salaire à fournir aux employés", color: "bg-info/15 text-info" },
  "Attestation de travail": { icon: Briefcase, desc: "Attestations administratives (banque, visa…)", color: "bg-primary/10 text-primary" },
  "Demande de congé": { icon: CalendarDays, desc: "Validation des congés et absences", color: "bg-success/15 text-success" },
  "Réclamation": { icon: MessageSquareWarning, desc: "Plaintes et signalements à traiter", color: "bg-warning/15 text-warning" },
  "Autre": { icon: MoreHorizontal, desc: "Autres demandes administratives", color: "bg-muted text-muted-foreground" },
};

const HRRequestsByType = ({ type }: { type: RequestType }) => {
  const { requests, employees } = useApp();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const meta = META[type];
  const Icon = meta.icon;

  const list = requests
    .filter((r) => r.type === type)
    .filter((r) => {
      const emp = employees.find((e) => e.id === r.employeeId);
      const matchSearch =
        !search ||
        emp?.fullName.toLowerCase().includes(search.toLowerCase()) ||
        r.subject.toLowerCase().includes(search.toLowerCase());
      const matchStatus = status === "all" || r.status === status;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  const pending = requests.filter((r) => r.type === type && r.status === "En attente").length;
  const inProgress = requests.filter((r) => r.type === type && r.status === "En cours").length;
  const done = requests.filter((r) => r.type === type && r.status === "Terminé").length;

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-start gap-4">
        <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${meta.color}`}>
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{type}</h1>
          <p className="text-sm text-muted-foreground">{meta.desc}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">En attente</div>
          <div className="text-2xl font-bold mt-1 text-warning">{pending}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">En cours</div>
          <div className="text-2xl font-bold mt-1 text-info">{inProgress}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Terminé</div>
          <div className="text-2xl font-bold mt-1 text-success">{done}</div>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher employé ou sujet…"
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="md:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous statuts</SelectItem>
              <SelectItem value="En attente">En attente</SelectItem>
              <SelectItem value="En cours">En cours</SelectItem>
              <SelectItem value="Terminé">Terminé</SelectItem>
              <SelectItem value="Refusé">Refusé</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-3 px-4">Employé</th>
                <th className="py-3 px-4">Département</th>
                <th className="py-3 px-4">Sujet</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => {
                const emp = employees.find((e) => e.id === r.employeeId);
                return (
                  <tr key={r.id} className="border-t border-border hover:bg-muted/40">
                    <td className="py-3 px-4 font-medium">
                      <Link to={`/hr/requests/${r.id}`} className="hover:text-primary">
                        {emp?.fullName}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{emp?.department}</td>
                    <td className="py-3 px-4 text-muted-foreground">{r.subject}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{formatDate(r.date)}</td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/hr/requests/${r.id}`}
                        className="inline-flex items-center text-primary text-sm font-medium hover:underline"
                      >
                        Traiter <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {list.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted-foreground">
                    Aucune demande de ce type.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default HRRequestsByType;
