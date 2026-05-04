import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useKioskI18n } from "@/i18n/KioskI18nContext";

type LocationState = {
  title?: string;
  message?: string;
};

const KioskConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useKioskI18n();

  const state = (location.state ?? {}) as LocationState;
  const title = useMemo(() => {
    if (state.title) return state.title;
    return lang === "ar" ? "تم إرسال طلبك" : "Demande envoyée";
  }, [state.title, lang]);
  const message = useMemo(() => {
    if (state.message) return state.message;
    return lang === "ar"
      ? "طلبك قيد المعالجة. يمكنك متابعة الحالة في صفحة تتبع الطلبات."
      : "Votre demande est en cours de traitement. Vous pouvez suivre le statut dans “Suivi des demandes”.";
  }, [state.message, lang]);

  // évite de garder l'état si on revient en arrière
  useEffect(() => {
    window.history.replaceState({}, "");
  }, []);

  return (
    <div className="h-full flex items-center justify-center">
      <Card className="w-full max-w-md p-6 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-success/12 text-success flex items-center justify-center mb-4">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <div className="text-xl font-bold">{title}</div>
        <div className="text-sm text-muted-foreground mt-2">{message}</div>

        <div className="mt-6 space-y-2">
          <Button className="w-full h-12 text-base" onClick={() => navigate("/kiosk/home")}>
            {lang === "ar" ? "العودة إلى الرئيسية" : "Retour à l’accueil"}
          </Button>
          <Button variant="outline" className="w-full h-12 text-base" onClick={() => navigate("/kiosk/requests")}>
            {lang === "ar" ? "متابعة الطلبات" : "Suivi des demandes"}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default KioskConfirmation;

