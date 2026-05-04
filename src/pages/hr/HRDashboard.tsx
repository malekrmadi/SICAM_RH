import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Inbox, Clock, Loader2, CheckCircle2, XCircle, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { StatusBadge, PriorityBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import { Link } from "react-router-dom";

const COLORS = ["hsl(var(--warning))", "hsl(var(--info))", "hsl(var(--success))", "hsl(var(--destructive))"];

const Stat = ({ icon: Icon, label, value, accent }: any) => (
  <Card className="p-5">
    <div className="flex items-start justify-between">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{label}</div>
        <div className="text-3xl font-bold">{value}</div>
      </div>
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${accent}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </Card>
);

const HRDashboard = () => {
  const { requests, employees } = useApp();

  const counts = {
    total: requests.length,
    pending: requests.filter(r => r.status === "En attente").length,
    progress: requests.filter(r => r.status === "En cours").length,
    done: requests.filter(r => r.status === "Terminé").length,
    refused: requests.filter(r => r.status === "Refusé").length,
  };

  const byType = ["Fiche de paie", "Attestation de travail", "Demande de congé", "Réclamation", "Autre"].map(t => ({
    type: t.length > 12 ? t.slice(0, 12) + "…" : t,
    count: requests.filter(r => r.type === t).length,
  }));

  const pieData = [
    { name: "En attente", value: counts.pending },
    { name: "En cours", value: counts.progress },
    { name: "Terminé", value: counts.done },
    { name: "Refusé", value: counts.refused },
  ];

  const recent = [...requests].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 5);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tableau de bord</h1>
          <p className="text-sm text-muted-foreground">Vue d'ensemble de l'activité RH — SICAM</p>
        </div>
        <div className="text-sm text-muted-foreground">
          {employees.length} employés actifs
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Stat icon={Inbox} label="Total demandes" value={counts.total} accent="bg-foreground text-background" />
        <Stat icon={Clock} label="En attente" value={counts.pending} accent="bg-warning/15 text-warning" />
        <Stat icon={Loader2} label="En cours" value={counts.progress} accent="bg-info/15 text-info" />
        <Stat icon={CheckCircle2} label="Terminées" value={counts.done} accent="bg-success/15 text-success" />
        <Stat icon={XCircle} label="Refusées" value={counts.refused} accent="bg-destructive/15 text-destructive" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Demandes par type</h3>
              <p className="text-xs text-muted-foreground">Répartition sur la période</p>
            </div>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byType}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="type" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" allowDecimals={false} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Statuts</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={2}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Demandes récentes</h3>
          <Link to="/hr/payslips" className="text-sm text-primary hover:underline">Gérer les demandes →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                <th className="py-2 pr-4">Employé</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Statut</th>
                <th className="py-2 pr-4">Priorité</th>
                <th className="py-2 pr-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(r => {
                const emp = employees.find(e => e.id === r.employeeId);
                return (
                  <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 cursor-pointer" onClick={() => window.location.assign(`/hr/requests/${r.id}`)}>
                    <td className="py-3 pr-4 font-medium">{emp?.fullName}</td>
                    <td className="py-3 pr-4">{r.type}</td>
                    <td className="py-3 pr-4"><StatusBadge status={r.status} /></td>
                    <td className="py-3 pr-4"><PriorityBadge priority={r.priority} /></td>
                    <td className="py-3 pr-4 text-muted-foreground">{formatDate(r.date)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default HRDashboard;
