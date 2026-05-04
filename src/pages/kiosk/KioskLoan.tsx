import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { HandCoins } from "lucide-react";

const KioskLoan = () => {
  const { kioskEmployee } = useAuth();
  const { createRequest } = useApp();
  const { t, lang } = useKioskI18n();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  if (!kioskEmployee) return null;

  const submit = () => {
    const subject = lang === "ar" ? "طلب قرض" : "Demande de prêt";
    const msg = `${lang === "ar" ? "المبلغ" : "Montant"}: ${amount || "-"}\n${note ? (lang === "ar" ? "ملاحظة" : "Note") + ": " + note : ""}`.trim();
    createRequest({ employeeId: kioskEmployee.id, type: "Autre", subject, message: msg });
    navigate("/kiosk/confirm", {
      state: {
        title: lang === "ar" ? "تم إرسال طلب القرض" : "Demande de prêt envoyée",
        message: lang === "ar"
          ? "طلبك قيد المعالجة من طرف الموارد البشرية."
          : "Votre demande est en cours de traitement par la RH.",
      },
    });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <HandCoins className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-lg">{t("kiosk.loan")}</div>
            <div className="text-xs text-muted-foreground">{lang === "ar" ? "أدخل معلومات بسيطة ثم أرسل." : "Saisissez le minimum puis envoyez."}</div>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{lang === "ar" ? "المبلغ (اختياري)" : "Montant (optionnel)"}</div>
          <Input value={amount} onChange={(e) => setAmount(e.target.value)} className="h-14 text-lg" placeholder={lang === "ar" ? "مثال: 500" : "Ex: 500"} />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{lang === "ar" ? "ملاحظة (اختياري)" : "Note (optionnel)"}</div>
          <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder={lang === "ar" ? "اكتب سطرًا واحدًا..." : "Une phrase suffit…"} />
        </div>

        <Button className="w-full h-12 text-base" onClick={submit}>
          {t("kiosk.send")}
        </Button>

        <Button variant="outline" className="w-full h-12 text-base" onClick={() => navigate("/kiosk/home")}>
          {t("kiosk.back")}
        </Button>
      </div>
    </div>
  );
};

export default KioskLoan;

