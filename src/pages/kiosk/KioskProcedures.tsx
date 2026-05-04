import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { BookOpen, ClipboardCheck, Wallet, FileBadge, ChevronRight, Printer } from "lucide-react";
import { DocumentPreview } from "@/components/kiosk/DocumentPreview";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

const procedures = [
  {
    id: "leave",
    fr: "Procédure congé",
    ar: "إجراء الإجازة",
    icon: ClipboardCheck,
    lines: [
      "PROCÉDURE CONGÉ (SICAM)",
      "",
      "1) Choisir la période souhaitée.",
      "2) Soumettre la demande via la borne.",
      "3) Validation chef hiérarchique puis RH.",
      "",
      "Délai moyen : 24–72h.",
    ],
  },
  {
    id: "advance",
    fr: "Procédure avance",
    ar: "إجراء السلفة",
    icon: Wallet,
    lines: [
      "PROCÉDURE AVANCE (SICAM)",
      "",
      "1) Saisir le montant souhaité.",
      "2) Ajouter une courte justification (optionnel).",
      "3) Validation RH.",
      "",
      "Réponse : selon calendrier paie.",
    ],
  },
  {
    id: "admin",
    fr: "Procédure administrative",
    ar: "إجراء إداري",
    icon: FileBadge,
    lines: [
      "PROCÉDURE ADMINISTRATIVE (SICAM)",
      "",
      "Documents courants :",
      "- Attestation de travail",
      "- Attestation de salaire",
      "- Validation congé",
      "",
      "Délai : 24–48h (selon charge RH).",
    ],
  },
];

const KioskProcedures = () => {
  const { t, lang } = useKioskI18n();
  const [selected, setSelected] = useState(procedures[0].id);
  const selectedProc = procedures.find((p) => p.id === selected)!;
  const [open, setOpen] = useState(false);

  const print = (name: string) => {
    toast.success(`${lang === "ar" ? "طباعة" : "Impression"} : ${name}`);
    setTimeout(() => window.print(), 400);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-lg">{t("kiosk.procedures")}</div>
            <div className="text-xs text-muted-foreground">{lang === "ar" ? "وثائق بسيطة للعرض." : "Documents simples à consulter."}</div>
          </div>
        </div>
      </Card>

      <div className="space-y-3 no-print">
        {procedures.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              className="kiosk-list-item"
              onClick={() => {
                setSelected(p.id);
                setOpen(true);
              }}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="kiosk-list-icon bg-primary/12 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-semibold truncate">{lang === "ar" ? p.ar : p.fr}</span>
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          );
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-4 sm:p-6">
          <DialogTitle className="text-base font-semibold">
            {lang === "ar" ? "معاينة الإجراء" : "Prévisualisation procédure"}
          </DialogTitle>
          <div className="print-area">
            <DocumentPreview
              title={lang === "ar" ? selectedProc.ar : selectedProc.fr}
              subtitle={lang === "ar" ? "SICAM — (mock)" : "SICAM — (mock)"}
              lines={selectedProc.lines}
            />
          </div>
          <div className="no-print">
            <Button className="w-full h-12 text-base" onClick={() => print(lang === "ar" ? selectedProc.ar : selectedProc.fr)}>
              <Printer className="h-5 w-5 mr-2" /> {t("kiosk.print")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default KioskProcedures;

