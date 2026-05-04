import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";
import { Inbox, Clock, CheckCircle2, XCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { useMemo, useState } from "react";

const KioskRequests = () => {
  const { kioskEmployee } = useAuth();
  const { requests } = useApp();
  const { t } = useKioskI18n();
  const [page, setPage] = useState(1);
  if (!kioskEmployee) return null;

  const myReqs = requests
    .filter(r => r.employeeId === kioskEmployee.id)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(myReqs.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return myReqs.slice(start, start + pageSize);
  }, [myReqs, safePage]);

  const kioskStatus = (s: string) => {
    if (s === "Refusé") return { key: "kiosk.status.rejected" as const, icon: XCircle, cls: "bg-destructive/10 text-destructive border-destructive/20" };
    if (s === "Terminé") return { key: "kiosk.status.approved" as const, icon: CheckCircle2, cls: "bg-success/10 text-success border-success/20" };
    return { key: "kiosk.status.pending" as const, icon: Clock, cls: "bg-warning/10 text-warning border-warning/20" };
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("kiosk.requests.title")}</h1>
        <p className="text-muted-foreground text-sm">{myReqs.length} {myReqs.length > 1 ? "demandes" : "demande"}</p>
      </div>

      {myReqs.length === 0 ? (
        <Card className="p-12 text-center">
          <Inbox className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-sm">{t("kiosk.requests.empty")}</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {pageItems.map((r) => {
            const st = kioskStatus(r.status);
            const Icon = st.icon;
            return (
              <Card key={r.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{r.subject}</div>
                    <div className="text-xs text-muted-foreground mt-1">{formatDateTime(r.date)}</div>
                  </div>
                  <div className={`shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${st.cls}`}>
                    <Icon className="h-4 w-4" />
                    {t(st.key)}
                  </div>
                </div>
              </Card>
            );
          })}

          <div className="flex items-center justify-between pt-1 no-print">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-card shadow-sm text-sm font-semibold disabled:opacity-50"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" /> ←
            </button>
            <div className="text-xs text-muted-foreground font-medium">
              Page {safePage} / {totalPages}
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-card shadow-sm text-sm font-semibold disabled:opacity-50"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              → <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default KioskRequests;
