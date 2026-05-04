import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SicamLogo } from "@/components/SicamLogo";
import { Loader2, ScanLine } from "lucide-react";
import { toast } from "sonner";
import { useKioskI18n } from "@/i18n/KioskI18nContext";

const KioskLogin = () => {
  const { loginKiosk } = useAuth();
  const navigate = useNavigate();
  const { t, dir } = useKioskI18n();
  const [badge, setBadge] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!badge.trim()) return;
    setLoading(true);
    const emp = await loginKiosk(badge);
    setLoading(false);
    if (emp) {
      toast.success(`${t("kiosk.welcome")} ${emp.fullName}`);
      navigate("/kiosk/home");
    } else {
      toast.error(t("kiosk.unknownBadge"));
    }
  };

  return (
    <div className="kiosk-shell" dir={dir}>
      <div className="kiosk-phone">
        <header className="bg-card border-b border-border px-4 py-4">
          <SicamLogo />
        </header>

        <main className="kiosk-page">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 text-primary mb-4">
              <ScanLine className="h-10 w-10" />
            </div>
            <h1 className="text-3xl font-bold mb-1">{t("kiosk.title")}</h1>
            <p className="text-muted-foreground text-sm">{t("kiosk.badgePrompt")}</p>
          </div>

          <form onSubmit={submit} className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("kiosk.badgeNumber")}</label>
              <Input
                autoFocus
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="ex. SG-1042"
                className="h-16 text-2xl text-center font-mono tracking-widest"
              />
            </div>
            <Button type="submit" className="w-full h-14 text-lg" disabled={loading}>
              {loading && <Loader2 className="h-5 w-5 mr-2 animate-spin" />}
              {t("kiosk.connect")}
            </Button>
            <div className="text-center text-[11px] text-muted-foreground pt-1">
              Badges démo : <span className="font-mono">SG-1042</span>, <span className="font-mono">SG-1078</span>, <span className="font-mono">SG-1101</span>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default KioskLogin;
