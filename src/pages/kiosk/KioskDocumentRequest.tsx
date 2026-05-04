import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { FileSignature, FileText } from "lucide-react";

const docTypes = [
  { id: "work", fr: "Attestation de travail", ar: "شهادة عمل" },
  { id: "salary", fr: "Attestation de salaire", ar: "شهادة راتب" },
  { id: "residence", fr: "Attestation de résidence", ar: "شهادة ترسيم" },
];

const KioskDocumentRequest = () => {
  const { kioskEmployee } = useAuth();
  const { createRequest } = useApp();
  const { t, lang } = useKioskI18n();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string>(docTypes[0].id);

  if (!kioskEmployee) return null;

  const submit = () => {
    const chosen = docTypes.find((d) => d.id === selected)!;
    const subject = lang === "ar" ? "طلب وثيقة" : "Demande de document";
    const msg = `${lang === "ar" ? "النوع" : "Type"}: ${lang === "ar" ? chosen.ar : chosen.fr}`;
    createRequest({ employeeId: kioskEmployee.id, type: "Attestation de travail", subject, message: msg });
    navigate("/kiosk/confirm", {
      state: {
        title: lang === "ar" ? "تم إرسال طلب الوثيقة" : "Demande de document envoyée",
        message: lang === "ar"
          ? "طلبك قيد المعالجة. سيتم إعلامك عند توفر الوثيقة."
          : "Votre demande est en cours de traitement. Vous serez notifié quand le document sera prêt.",
      },
    });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <FileSignature className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-lg">{t("kiosk.docRequest")}</div>
            <div className="text-xs text-muted-foreground">{lang === "ar" ? "اختر نوع الوثيقة ثم أرسل." : "Choisissez le type puis envoyez."}</div>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {docTypes.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelected(d.id)}
            className={`w-full text-left rounded-2xl border px-4 py-4 transition-colors ${
              selected === d.id ? "border-foreground bg-foreground text-background" : "border-border bg-card"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {lang === "ar" ? d.ar : d.fr}
              </div>
              <div className={`text-xs ${selected === d.id ? "text-background/70" : "text-muted-foreground"}`}>›</div>
            </div>
          </button>
        ))}

        <Button className="w-full h-14 text-lg" onClick={submit}>
          {t("kiosk.send")}
        </Button>

        <Button variant="outline" className="w-full h-14 text-lg" onClick={() => navigate("/kiosk/home")}>
          {t("kiosk.back")}
        </Button>
      </div>
    </div>
  );
};

export default KioskDocumentRequest;

