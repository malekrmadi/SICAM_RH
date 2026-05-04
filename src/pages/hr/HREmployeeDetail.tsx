import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatDateTime } from "@/lib/format";
import { ArrowLeft, FileText, Download, Mail, Briefcase, CalendarDays, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const HREmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, requests, documents } = useApp();
  const emp = employees.find((e) => e.id === id);

  if (!emp) {
    return (
      <div className="p-8">
        <p>
          Employé introuvable.{" "}
          <Link to="/hr/employees" className="text-primary">
            Retour
          </Link>
        </p>
      </div>
    );
  }

  const empReqs = requests
    .filter((r) => r.employeeId === emp.id)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  const empDocs = documents
    .filter((d) => d.employeeId === emp.id)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div className="p-8 space-y-6 max-w-6xl">
      <Button variant="ghost" size="sm" onClick={() => navigate("/hr/employees")}>
        <ArrowLeft className="h-4 w-4 mr-2" /> Retour aux employés
      </Button>

      <Card className="p-6">
        <div className="flex items-start gap-5">
          <div className="h-20 w-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
            {emp.fullName.split(" ").map((s) => s[0]).slice(0, 2).join("")}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{emp.fullName}</h1>
            <p className="text-muted-foreground">{emp.position}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant="outline" className="font-mono">
                {emp.badgeId}
              </Badge>
              <Badge variant="outline">
                <Briefcase className="h-3 w-3 mr-1" /> {emp.department}
              </Badge>
              <Badge variant="outline">
                <CalendarDays className="h-3 w-3 mr-1" /> Embauché le {formatDate(emp.hireDate)}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Solde congés</div>
            <div className="text-3xl font-bold text-primary">{emp.leaveBalance} j</div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Demandes totales</div>
          <div className="text-2xl font-bold mt-1">{empReqs.length}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">En attente / cours</div>
          <div className="text-2xl font-bold mt-1 text-warning">
            {empReqs.filter((r) => r.status === "En attente" || r.status === "En cours").length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Documents</div>
          <div className="text-2xl font-bold mt-1">{empDocs.length}</div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" /> Historique des demandes
          </h3>
          {empReqs.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune demande.</p>
          ) : (
            <ul className="space-y-2">
              {empReqs.map((r) => (
                <li key={r.id}>
                  <Link
                    to={`/hr/requests/${r.id}`}
                    className="flex items-center justify-between p-3 rounded-md border border-border hover:border-primary/50 hover:bg-muted/40 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium truncate">{r.subject}</div>
                      <div className="text-xs text-muted-foreground">
                        {r.type} • {formatDate(r.date)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-3">
                      <StatusBadge status={r.status} />
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" /> Documents liés
          </h3>
          {empDocs.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucun document.</p>
          ) : (
            <ul className="space-y-2">
              {empDocs.map((d) => (
                <li
                  key={d.id}
                  className="flex items-center justify-between p-3 rounded-md border border-border"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{d.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {formatDateTime(d.date)} • {d.sizeKb} Ko
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast("Téléchargement simulé")}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
};

export default HREmployeeDetail;
