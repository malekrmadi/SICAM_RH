import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useMemo, useState } from "react";
import { SicamLogo } from "@/components/SicamLogo";
import { useKioskI18n } from "@/i18n/KioskI18nContext";
import { ChevronLeft } from "lucide-react";

const KioskLayout = () => {
  const { kioskEmployee, logoutKiosk } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, setLang, t } = useKioskI18n();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => { if (!kioskEmployee) navigate("/kiosk", { replace: true }); }, [kioskEmployee, navigate]);
  if (!kioskEmployee) return null;

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const dateTimeLabel = useMemo(() => {
    const d = now;
    const date = d.toLocaleDateString(lang === "ar" ? "ar-TN" : "fr-FR", { weekday: "short", year: "numeric", month: "2-digit", day: "2-digit" });
    const time = d.toLocaleTimeString(lang === "ar" ? "ar-TN" : "fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    return `${date} • ${time}`;
  }, [now, lang]);

  // Bonus: retour à l’accueil après inactivité
  useEffect(() => {
    const ms = 60_000;
    let timeout: number | undefined;

    const arm = () => {
      if (timeout) window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        if (location.pathname.startsWith("/kiosk/") && location.pathname !== "/kiosk/home") {
          navigate("/kiosk/home");
        }
      }, ms);
    };

    const onAny = () => arm();
    arm();
    window.addEventListener("pointerdown", onAny, { passive: true });
    window.addEventListener("keydown", onAny);
    window.addEventListener("touchstart", onAny, { passive: true });
    return () => {
      if (timeout) window.clearTimeout(timeout);
      window.removeEventListener("pointerdown", onAny);
      window.removeEventListener("keydown", onAny);
      window.removeEventListener("touchstart", onAny);
    };
  }, [location.pathname, navigate]);

  const showBack = location.pathname !== "/kiosk/home";

  return (
    <div className="kiosk-shell">
      <div className="kiosk-phone bg-kiosk-surface">
        <header className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border no-print">
          <div className="px-4 py-3">
            {/* Ligne 1: logo (gauche) / date+heure (droite) */}
            <div className="flex items-start justify-between gap-3">
              <div className="shrink-0">
                <SicamLogo className="[&_.text-muted-foreground]:text-muted-foreground" />
              </div>
              <div className="shrink-0 text-end">
                <div className="text-[11px] text-muted-foreground leading-tight whitespace-nowrap">{dateTimeLabel}</div>
                <div className="mt-1 flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => setLang("fr")}
                    className={`px-2 py-1 rounded-md text-[11px] border ${lang === "fr" ? "bg-foreground text-background border-foreground" : "bg-card text-foreground border-border"}`}
                  >
                    FR
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("ar")}
                    className={`px-2 py-1 rounded-md text-[11px] border ${lang === "ar" ? "bg-foreground text-background border-foreground" : "bg-card text-foreground border-border"}`}
                  >
                    AR
                  </button>
                </div>
              </div>
            </div>

            {/* Ligne 2: employé + matricule (pleine largeur, alignement propre) */}
            <div className="mt-2 flex items-baseline justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{kioskEmployee.fullName}</div>
                <div className="text-xs text-muted-foreground font-mono truncate">Matricule : {kioskEmployee.badgeId}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Bouton retour mobile, fixe sous le header */}
        {showBack && (
          <div className="sticky top-[104px] z-10 px-4 pt-3 pb-1 bg-kiosk-surface/90 backdrop-blur no-print">
            <button
              type="button"
              onClick={() => navigate("/kiosk/home")}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-card shadow-sm text-sm font-semibold"
            >
              <ChevronLeft className="h-4 w-4" />
              {t("kiosk.back")}
            </button>
          </div>
        )}

        <main className="kiosk-page flex-1">
          <Outlet />
          <div className="mt-6 text-[11px] text-muted-foreground text-center no-print">{t("kiosk.autoHome")}</div>
          <div className="mt-2 text-[11px] text-muted-foreground text-center no-print">
            <button
              type="button"
              className="underline underline-offset-2"
              onClick={() => { logoutKiosk(); navigate("/kiosk"); }}
            >
              Quitter
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default KioskLayout;
