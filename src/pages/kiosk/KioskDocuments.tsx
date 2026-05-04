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
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const KioskDocuments = () => {
  const { kioskEmployee } = useAuth();
  const { documents } = useApp();
  const { t, lang } = useKioskI18n();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  if (!kioskEmployee) return null;

  // Cette page = "Bulletin de paie" → n'afficher que les bulletins
  const myDocs = documents
    .filter(d => d.employeeId === kioskEmployee.id)
    .filter(d => d.name.toLowerCase().includes("fiche_paie"));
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
          <div className="space-y-3 no-print">
            {myDocs.map(d => (
              <button
                key={d.id}
                className="kiosk-list-item"
                onClick={() => {
                  setSelectedId(d.id);
                  setOpen(true);
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="kiosk-list-icon bg-success/12 text-success">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{d.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{formatDateTime(d.date)} • {d.sizeKb} Ko</div>
                    </div>
                  </div>
                  <div className="text-muted-foreground">›</div>
                </div>
              </button>
            ))}
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="p-4 sm:p-6 max-w-[520px]">
              <div className="flex items-center justify-between gap-3">
                <DialogTitle className="text-base font-semibold">
                  {lang === "ar" ? "معاينة الوثيقة" : "Prévisualisation"}
                </DialogTitle>
              </div>

              {selected && (
                <div className="print-area">
                  <DocumentPreview
                    title={selected.name.replace(".pdf", "").replace(/_/g, " ")}
                    subtitle={`${kioskEmployee.fullName} • Matricule ${kioskEmployee.badgeId} • ${formatDateTime(selected.date)}`}
                    lines={
                      selected.name.toLowerCase().includes("fiche_paie")
                        ? [
                            "BULLETIN DE PAIE — Mars 2026",
                            "",
                            `Employé : ${kioskEmployee.fullName}`,
                            `Matricule : ${kioskEmployee.badgeId}`,
                            `Service : ${kioskEmployee.department}`,
                            "",
                            "RÉMUNÉRATION (mock)",
                            "Salaire de base : 1 480,000 TND",
                            "Prime de rendement : 120,000 TND",
                            "Prime de transport : 45,000 TND",
                            "Heures supplémentaires : 60,000 TND",
                            "",
                            "Retenues : 210,000 TND",
                            "NET À PAYER : 1 495,000 TND",
                          ]
                        : selected.name.toLowerCase().includes("attestation")
                          ? [
                              "ATTESTATION DE TRAVAIL",
                              "",
                              "Nous soussignés, SICAM, attestons que :",
                              `M./Mme ${kioskEmployee.fullName}, matricule ${kioskEmployee.badgeId},`,
                              `occupe le poste de ${kioskEmployee.position} au sein du service ${kioskEmployee.department}.`,
                              "",
                              "La présente attestation est délivrée à l’intéressé(e) pour servir et valoir ce que de droit.",
                              "",
                              `Fait à Tunis, le ${new Date().toLocaleDateString("fr-FR")}`,
                            ]
                          : undefined
                    }
                  />
                </div>
              )}

              {selected && (
                <div className="no-print">
                  <Button className="w-full h-12 text-base" onClick={() => print(selected.name)}>
                    <Printer className="h-5 w-5 mr-2" /> {t("kiosk.print")}
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
};

export default KioskDocuments;
