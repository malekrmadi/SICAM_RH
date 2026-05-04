import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { BookOpen, ShieldCheck, HardHat, Flame } from "lucide-react";
import { DocumentPreview } from "@/components/kiosk/DocumentPreview";

const procedures = [
  {
    id: "safety",
    fr: "Sécurité en atelier",
    ar: "السلامة في الورشة",
    icon: ShieldCheck,
    lines: ["Règles essentielles de sécurité.", "Portez les EPI.", "Signalez tout danger immédiatement."],
  },
  {
    id: "ppe",
    fr: "Port des EPI",
    ar: "معدات الوقاية الشخصية",
    icon: HardHat,
    lines: ["Casque / gants / lunettes selon poste.", "EPI obligatoire en zone production."],
  },
  {
    id: "fire",
    fr: "Procédure incendie",
    ar: "إجراءات الحريق",
    icon: Flame,
    lines: ["Gardez votre calme.", "Suivez les issues de secours.", "Rendez-vous au point de rassemblement."],
  },
];

const KioskProcedures = () => {
  const { t, lang } = useKioskI18n();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(procedures[0].id);
  const selectedProc = procedures.find((p) => p.id === selected)!;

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

      <DocumentPreview
        title={lang === "ar" ? selectedProc.ar : selectedProc.fr}
        subtitle={lang === "ar" ? "إجراء (نموذج)" : "Procédure (mock)"}
        lines={selectedProc.lines}
      />

      <div className="space-y-3 no-print">
        {procedures.map((p) => {
          const Icon = p.icon;
          const active = p.id === selected;
          return (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className={`w-full text-left rounded-2xl border px-4 py-4 transition-colors ${
                active ? "border-foreground bg-foreground text-background" : "border-border bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="font-semibold flex items-center gap-2">
                  <Icon className="h-5 w-5" />
                  {lang === "ar" ? p.ar : p.fr}
                </div>
                <div className={`text-xs ${active ? "text-background/70" : "text-muted-foreground"}`}>›</div>
              </div>
            </button>
          );
        })}

        <Button variant="outline" className="w-full h-14 text-lg" onClick={() => navigate("/kiosk/home")}>
          {t("kiosk.back")}
        </Button>
      </div>
    </div>
  );
};

export default KioskProcedures;

