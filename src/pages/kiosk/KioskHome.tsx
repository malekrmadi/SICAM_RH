import { useNavigate } from "react-router-dom";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { FileText, HandCoins, FileSignature, BookOpen, MessageSquareWarning, ClipboardList } from "lucide-react";

const KioskHome = () => {
  const navigate = useNavigate();
  const { t } = useKioskI18n();

  return (
    <div className="space-y-4 animate-fade-in">
      <button className="kiosk-button" onClick={() => navigate("/kiosk/payslip")}>
        <span className="flex items-center gap-3">
          <FileText className="h-6 w-6" />
          {t("kiosk.payslip")}
        </span>
        <span className="text-background/70">›</span>
      </button>

      <button className="kiosk-button" onClick={() => navigate("/kiosk/loan")}>
        <span className="flex items-center gap-3">
          <HandCoins className="h-6 w-6" />
          {t("kiosk.loan")}
        </span>
        <span className="text-background/70">›</span>
      </button>

      <button className="kiosk-button" onClick={() => navigate("/kiosk/document-request")}>
        <span className="flex items-center gap-3">
          <FileSignature className="h-6 w-6" />
          {t("kiosk.docRequest")}
        </span>
        <span className="text-background/70">›</span>
      </button>

      <button className="kiosk-button-secondary" onClick={() => navigate("/kiosk/procedures")}>
        <span className="flex items-center gap-3">
          <BookOpen className="h-6 w-6" />
          {t("kiosk.procedures")}
        </span>
        <span className="text-muted-foreground">›</span>
      </button>

      <button className="kiosk-button-secondary" onClick={() => navigate("/kiosk/claim")}>
        <span className="flex items-center gap-3">
          <MessageSquareWarning className="h-6 w-6" />
          {t("kiosk.claim")}
        </span>
        <span className="text-muted-foreground">›</span>
      </button>

      <div className="pt-2">
        <button className="kiosk-button-secondary" onClick={() => navigate("/kiosk/requests")}>
          <span className="flex items-center gap-3">
            <ClipboardList className="h-6 w-6" />
            {t("kiosk.requests.title")}
          </span>
          <span className="text-muted-foreground">›</span>
        </button>
      </div>
    </div>
  );
};

export default KioskHome;
