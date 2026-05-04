import { useNavigate } from "react-router-dom";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { FileText, HandCoins, FileSignature, BookOpen, MessageSquareWarning, ClipboardList, ChevronRight } from "lucide-react";

const KioskHome = () => {
  const navigate = useNavigate();
  const { t } = useKioskI18n();

  return (
    <div className="space-y-3 animate-fade-in">
      <button className="kiosk-list-item" onClick={() => navigate("/kiosk/payslip")}>
        <span className="flex items-center gap-3 min-w-0">
          <span className="kiosk-list-icon bg-success/12 text-success">
            <FileText className="h-5 w-5" />
          </span>
          <span className="font-semibold truncate">{t("kiosk.payslip")}</span>
        </span>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </button>

      <button className="kiosk-list-item" onClick={() => navigate("/kiosk/loan")}>
        <span className="flex items-center gap-3 min-w-0">
          <span className="kiosk-list-icon bg-info/12 text-info">
            <HandCoins className="h-5 w-5" />
          </span>
          <span className="font-semibold truncate">{t("kiosk.loan")}</span>
        </span>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </button>

      <button className="kiosk-list-item" onClick={() => navigate("/kiosk/document-request")}>
        <span className="flex items-center gap-3 min-w-0">
          <span className="kiosk-list-icon bg-warning/12 text-warning">
            <FileSignature className="h-5 w-5" />
          </span>
          <span className="font-semibold truncate">{t("kiosk.docRequest")}</span>
        </span>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </button>

      <button className="kiosk-list-item" onClick={() => navigate("/kiosk/procedures")}>
        <span className="flex items-center gap-3 min-w-0">
          <span className="kiosk-list-icon bg-primary/12 text-primary">
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="font-semibold truncate">{t("kiosk.procedures")}</span>
        </span>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </button>

      <button className="kiosk-list-item" onClick={() => navigate("/kiosk/claim")}>
        <span className="flex items-center gap-3 min-w-0">
          <span className="kiosk-list-icon bg-destructive/10 text-destructive">
            <MessageSquareWarning className="h-5 w-5" />
          </span>
          <span className="font-semibold truncate">{t("kiosk.claim")}</span>
        </span>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </button>

      <div className="pt-2">
        <button className="kiosk-list-item" onClick={() => navigate("/kiosk/requests")}>
          <span className="flex items-center gap-3 min-w-0">
            <span className="kiosk-list-icon bg-foreground/8 text-foreground">
              <ClipboardList className="h-5 w-5" />
            </span>
            <span className="font-semibold truncate">{t("kiosk.requests.title")}</span>
          </span>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
};

export default KioskHome;
