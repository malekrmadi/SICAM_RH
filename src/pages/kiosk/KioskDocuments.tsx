import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Printer, Inbox } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { toast } from "sonner";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { DocumentPreview } from "@/components/kiosk/DocumentPreview";
import { useState } from "react";

const KioskDocuments = () => {
  const { kioskEmployee } = useAuth();
  const { documents } = useApp();
  const { t, lang } = useKioskI18n();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  if (!kioskEmployee) return null;

  const myDocs = documents.filter(d => d.employeeId === kioskEmployee.id);
  const selected = myDocs.find(d => d.id === selectedId) ?? myDocs[0] ?? null;

  const print = (name: string) => {
    toast.success(`${t("kiosk.print")} : ${name}`);
    setTimeout(() => window.print(), 400);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("kiosk.payslip")}</h1>
        <p className="text-muted-foreground text-sm">{lang === "ar" ? "اختر وثيقة ثم اطبع." : "Choisissez un document puis imprimez."}</p>
      </div>

      {myDocs.length === 0 ? (
        <Card className="p-12 text-center">
          <Inbox className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-sm">{t("kiosk.requests.empty")}</p>
        </Card>
      ) : (
        <>
          {selected && (
            <div className="print-area">
              <DocumentPreview
                title={selected.name}
                subtitle={`${kioskEmployee.fullName} • ${kioskEmployee.badgeId} • ${formatDateTime(selected.date)}`}
              />
            </div>
          )}

          <div className="space-y-3 no-print">
            {myDocs.map(d => (
              <button
                key={d.id}
                className={`w-full text-left rounded-2xl border px-4 py-4 transition-colors ${selected?.id === d.id ? "border-foreground bg-foreground text-background" : "border-border bg-card"}`}
                onClick={() => setSelectedId(d.id)}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate flex items-center gap-2">
                      <FileText className="h-5 w-5 shrink-0" />
                      {d.name}
                    </div>
                    <div className={`text-xs mt-1 ${selected?.id === d.id ? "text-background/70" : "text-muted-foreground"}`}>
                      {formatDateTime(d.date)}
                    </div>
                  </div>
                  <div className="text-xs whitespace-nowrap">{d.sizeKb} Ko</div>
                </div>
              </button>
            ))}

            {selected && (
              <Button className="w-full h-14 text-lg" onClick={() => print(selected.name)}>
                <Printer className="h-5 w-5 mr-2" /> {t("kiosk.print")}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default KioskDocuments;
