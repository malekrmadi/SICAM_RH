import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type KioskLang = "fr" | "ar";

type Dict = Record<string, { fr: string; ar: string }>;

const dict: Dict = {
  "lang.fr": { fr: "Français", ar: "الفرنسية" },
  "lang.ar": { fr: "Arabe", ar: "العربية" },
  "kiosk.title": { fr: "Borne RH", ar: "محطة الموارد البشرية" },
  "kiosk.badgePrompt": { fr: "Présentez votre badge ou saisissez votre identifiant.", ar: "قدّم بطاقتك أو أدخل معرفك." },
  "kiosk.badgeNumber": { fr: "Numéro de badge", ar: "رقم البطاقة" },
  "kiosk.connect": { fr: "Se connecter", ar: "تسجيل الدخول" },
  "kiosk.unknownBadge": { fr: "Badge inconnu", ar: "بطاقة غير معروفة" },
  "kiosk.welcome": { fr: "Bienvenue", ar: "مرحباً" },
  "kiosk.home": { fr: "Accueil", ar: "الرئيسية" },
  "kiosk.payslip": { fr: "Bulletin de paie", ar: "قسيمة الراتب" },
  "kiosk.loan": { fr: "Demande de prêt", ar: "طلب قرض" },
  "kiosk.docRequest": { fr: "Demande de document", ar: "طلب وثيقة" },
  "kiosk.procedures": { fr: "Documentation & procédures", ar: "التوثيق والإجراءات" },
  "kiosk.claim": { fr: "Réclamation & suggestion", ar: "شكوى واقتراح" },
  "kiosk.back": { fr: "Retour", ar: "رجوع" },
  "kiosk.print": { fr: "Imprimer", ar: "طباعة" },
  "kiosk.send": { fr: "Envoyer", ar: "إرسال" },
  "kiosk.done": { fr: "Terminer", ar: "إنهاء" },
  "kiosk.status.pending": { fr: "En attente", ar: "قيد الانتظار" },
  "kiosk.status.approved": { fr: "Validé", ar: "مقبول" },
  "kiosk.status.rejected": { fr: "Refusé", ar: "مرفوض" },
  "kiosk.requests.title": { fr: "Suivi des demandes", ar: "متابعة الطلبات" },
  "kiosk.requests.empty": { fr: "Aucune demande pour le moment.", ar: "لا توجد طلبات حالياً." },
  "kiosk.autoHome": { fr: "Retour automatique à l’accueil après inactivité.", ar: "العودة تلقائياً إلى الرئيسية بعد عدم النشاط." },
};

interface KioskI18nValue {
  lang: KioskLang;
  dir: "ltr" | "rtl";
  setLang: (l: KioskLang) => void;
  t: (key: keyof typeof dict) => string;
}

const KioskI18nContext = createContext<KioskI18nValue | null>(null);

export const KioskI18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<KioskLang>("fr");
  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value = useMemo<KioskI18nValue>(() => ({
    lang,
    dir,
    setLang,
    t: (key) => dict[key][lang],
  }), [lang, dir]);

  return <KioskI18nContext.Provider value={value}>{children}</KioskI18nContext.Provider>;
};

export const useKioskI18n = () => {
  const ctx = useContext(KioskI18nContext);
  if (!ctx) throw new Error("useKioskI18n must be used within KioskI18nProvider");
  return ctx;
};

