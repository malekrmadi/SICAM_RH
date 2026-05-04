import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Briefcase, CalendarDays, MessageSquareWarning, MoreHorizontal, Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { RequestType } from "@/mock-data/types";

const types: { type: RequestType; icon: any; desc: string }[] = [
  { type: "Fiche de paie", icon: FileText, desc: "Récupérer un bulletin de salaire" },
  { type: "Attestation de travail", icon: Briefcase, desc: "Pour banque, visa, location…" },
  { type: "Demande de congé", icon: CalendarDays, desc: "Poser des jours de congé" },
  { type: "Réclamation", icon: MessageSquareWarning, desc: "Signaler un problème" },
  { type: "Autre", icon: MoreHorizontal, desc: "Autre type de demande" },
];

const KioskNewRequest = () => {
  const { kioskEmployee } = useAuth();
  const { createRequest } = useApp();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<RequestType | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!kioskEmployee) return null;

  const submit = async () => {
    if (!selected || !subject.trim()) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 700));
    createRequest({ employeeId: kioskEmployee.id, type: selected, subject: subject.trim(), message: message.trim() });
    setSubmitting(false);
    toast.success("Demande envoyée à la RH");
    navigate("/kiosk/requests");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Nouvelle demande</h1>
        <p className="text-muted-foreground">Sélectionnez le type de demande puis remplissez les informations.</p>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">1. Type de demande</h3>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {types.map(t => {
            const isActive = selected === t.type;
            return (
              <button
                key={t.type}
                onClick={() => { setSelected(t.type); if (!subject) setSubject(t.type); }}
                className={cn(
                  "kiosk-tile relative",
                  isActive && "border-primary ring-2 ring-primary/30 bg-primary/5"
                )}
              >
                {isActive && <Check className="absolute top-3 right-3 h-5 w-5 text-primary" />}
                <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center mb-3",
                  isActive ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
                  <t.icon className="h-6 w-6" />
                </div>
                <div className="font-semibold text-sm mb-1">{t.type}</div>
                <div className="text-xs text-muted-foreground">{t.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <Card className="p-6 animate-fade-in">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">2. Détails</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Sujet</Label>
              <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Résumé court" className="h-12 text-base" />
            </div>
            <div className="space-y-2">
              <Label>Message (optionnel)</Label>
              <Textarea rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder="Précisez votre demande…" />
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" size="lg" onClick={() => { setSelected(null); setSubject(""); setMessage(""); }}>Annuler</Button>
              <Button size="lg" className="flex-1 h-12 text-base" disabled={!subject.trim() || submitting} onClick={submit}>
                {submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Envoyer ma demande
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default KioskNewRequest;
