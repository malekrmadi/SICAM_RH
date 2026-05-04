import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { toast } from "sonner";
import { MessageSquareWarning } from "lucide-react";

const KioskClaimSuggestion = () => {
  const { kioskEmployee } = useAuth();
  const { createRequest } = useApp();
  const { t, lang } = useKioskI18n();
  const navigate = useNavigate();
  const [text, setText] = useState("");

  if (!kioskEmployee) return null;

  const submit = () => {
    const subject = lang === "ar" ? "شكوى / اقتراح" : "Réclamation / suggestion";
    createRequest({ employeeId: kioskEmployee.id, type: "Réclamation", subject, message: text.trim() || (lang === "ar" ? "(بدون نص)" : "(sans texte)") });
    toast.success(lang === "ar" ? "تم الإرسال" : "Envoyé");
    navigate("/kiosk/home");
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <MessageSquareWarning className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-lg">{t("kiosk.claim")}</div>
            <div className="text-xs text-muted-foreground">{lang === "ar" ? "اكتب جملة قصيرة." : "Une phrase courte suffit."}</div>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder={lang === "ar" ? "اكتب هنا..." : "Écrivez ici…"}
        />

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

export default KioskClaimSuggestion;

