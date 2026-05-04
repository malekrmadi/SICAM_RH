import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge, PriorityBadge } from "@/components/StatusBadge";
import { formatDateTime } from "@/lib/format";
import {
  ArrowLeft,
  Paperclip,
  Upload,
  Check,
  X,
  Send,
  CheckCircle2,
  FileText,
  Download,
} from "lucide-react";
import { toast } from "sonner";

const HR_NAME = "Leïla Mansouri";

const HRRequestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requests, employees, documents, updateRequestStatus, addMessage, addDocument } = useApp();
  const req = requests.find((r) => r.id === id);
  const emp = req ? employees.find((e) => e.id === req.employeeId) : null;
  const reqDocs = documents.filter((d) => d.relatedRequestId === id);

  const [message, setMessage] = useState("");
  const [docName, setDocName] = useState("");

  if (!req || !emp) {
    return (
      <div className="p-8">
        <p>
          Demande introuvable.{" "}
          <Link className="text-primary" to="/hr">
            Retour
          </Link>
        </p>
      </div>
    );
  }

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    addMessage(req.id, { author: "hr", authorName: HR_NAME, text: text.trim() });
    setMessage("");
  };

  const uploadDoc = () => {
    const name = docName.trim() || `Document_${req.type.replace(/\s/g, "_")}_${Date.now().toString().slice(-5)}.pdf`;
    const finalName = name.endsWith(".pdf") ? name : `${name}.pdf`;
    addDocument({ employeeId: emp.id, name: finalName, relatedRequestId: req.id });
    setDocName("");
    toast.success("Document joint à la demande");
  };

  const finish = () => {
    if (message.trim()) sendMessage(message);
    updateRequestStatus(req.id, "Terminé");
    toast.success("Demande marquée comme terminée");
  };

  const accept = () => {
    if (message.trim()) sendMessage(message);
    updateRequestStatus(req.id, "Terminé");
    toast.success("Demande de congé acceptée");
  };

  const refuse = () => {
    if (message.trim()) sendMessage(message);
    updateRequestStatus(req.id, "Refusé");
    toast.success("Demande de congé refusée");
  };

  const reply = () => {
    sendMessage(message);
    if (req.status === "En attente") updateRequestStatus(req.id, "En cours");
    toast.success("Réponse envoyée");
  };

  const close = () => {
    if (message.trim()) sendMessage(message);
    updateRequestStatus(req.id, "Terminé");
    toast.success("Réclamation clôturée");
  };

  const isClosed = req.status === "Terminé" || req.status === "Refusé";

  /* ----------------- Traitement par type ----------------- */
  const renderProcessing = () => {
    if (isClosed) {
      return (
        <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 border border-border text-sm">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <div>
            Cette demande est <strong>{req.status.toLowerCase()}</strong>. Aucune action requise.
          </div>
        </div>
      );
    }

    switch (req.type) {
      case "Fiche de paie":
      case "Attestation de travail":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Document à joindre</Label>
              <div className="flex gap-2">
                <Input
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder={`ex. ${req.type === "Fiche de paie" ? "Fiche_paie_Avril.pdf" : "Attestation_travail.pdf"}`}
                />
                <Button variant="outline" onClick={uploadDoc}>
                  <Upload className="h-4 w-4 mr-2" /> Joindre
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Le document sera visible par l'employé sur sa borne.
              </p>
            </div>

            <div className="space-y-2">
              <Label>Message (optionnel)</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Note pour l'employé…"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" onClick={() => sendMessage(message)} disabled={!message.trim()}>
                <Send className="h-4 w-4 mr-2" /> Envoyer le message
              </Button>
              <Button onClick={finish} disabled={reqDocs.length === 0}>
                <Check className="h-4 w-4 mr-2" /> Marquer comme terminé
              </Button>
            </div>
            {reqDocs.length === 0 && (
              <p className="text-xs text-warning">Joignez au moins un document avant de clôturer.</p>
            )}
          </div>
        );

      case "Demande de congé":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Solde actuel</div>
                <div className="font-bold text-lg text-primary">{emp.leaveBalance} j</div>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Département</div>
                <div className="font-medium">{emp.department}</div>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Ancienneté</div>
                <div className="font-medium">
                  {new Date().getFullYear() - new Date(emp.hireDate).getFullYear()} ans
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Message (optionnel)</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Justification ou commentaire…"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" onClick={refuse} className="text-destructive border-destructive/40 hover:bg-destructive/10 hover:text-destructive">
                <X className="h-4 w-4 mr-2" /> Refuser
              </Button>
              <Button onClick={accept} className="bg-success hover:bg-success/90 text-success-foreground">
                <Check className="h-4 w-4 mr-2" /> Accepter
              </Button>
            </div>
          </div>
        );

      case "Réclamation":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Réponse à la réclamation</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Réponse officielle à l'employé…"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" onClick={reply} disabled={!message.trim()}>
                <Send className="h-4 w-4 mr-2" /> Répondre
              </Button>
              <Button onClick={close}>
                <Check className="h-4 w-4 mr-2" /> Clôturer
              </Button>
            </div>
          </div>
        );

      case "Autre":
      default:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Message libre</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Réponse à l'employé…"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Statut de la demande</Label>
              <div className="flex flex-wrap gap-2">
                {(["En attente", "En cours", "Terminé", "Refusé"] as const).map((s) => (
                  <Button
                    key={s}
                    variant={req.status === s ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      updateRequestStatus(req.id, s);
                      toast.success(`Statut : ${s}`);
                    }}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" onClick={uploadDoc}>
                <Upload className="h-4 w-4 mr-2" /> Joindre un document
              </Button>
              <Button onClick={() => sendMessage(message)} disabled={!message.trim()}>
                <Send className="h-4 w-4 mr-2" /> Envoyer
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-6xl">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-4 w-4 mr-2" /> Retour
      </Button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* En-tête */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                  Demande #{req.id} • {req.type}
                </div>
                <h1 className="text-xl font-bold">{req.subject}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Créée le {formatDateTime(req.date)}
                </p>
              </div>
              <div className="flex gap-2">
                <StatusBadge status={req.status} />
                <PriorityBadge priority={req.priority} />
              </div>
            </div>
          </Card>

          {/* Conversation */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Conversation</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
              {req.messages.length === 0 && (
                <p className="text-sm text-muted-foreground">Aucun message échangé.</p>
              )}
              {req.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.author === "hr" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      m.author === "hr"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-xs opacity-80 mb-1">
                      <span className="font-medium">
                        {m.author === "hr" ? `${m.authorName} (RH)` : m.authorName}
                      </span>
                      <span>{formatDateTime(m.date)}</span>
                    </div>
                    <p className="text-sm">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Zone de traitement RH contextuelle */}
          <Card className="p-6 border-primary/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Traitement RH</h3>
              <span className="text-xs text-muted-foreground">
                Action selon : <strong>{req.type}</strong>
              </span>
            </div>
            {renderProcessing()}
          </Card>

          {/* Documents joints */}
          {reqDocs.length > 0 && (
            <Card className="p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Paperclip className="h-4 w-4" /> Documents joints ({reqDocs.length})
              </h3>
              <div className="space-y-2">
                {reqDocs.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded bg-primary/10 text-primary flex items-center justify-center">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{d.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {d.sizeKb} Ko • {formatDateTime(d.date)}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => toast("Téléchargement simulé")}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar employé */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Employé</h3>
            <Link
              to={`/hr/employees/${emp.id}`}
              className="flex items-center gap-3 mb-4 group"
            >
              <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {emp.fullName.split(" ").map((s) => s[0]).slice(0, 2).join("")}
              </div>
              <div>
                <div className="font-medium group-hover:text-primary transition-colors">
                  {emp.fullName}
                </div>
                <div className="text-xs text-muted-foreground">{emp.position}</div>
              </div>
            </Link>
            <dl className="text-sm space-y-2">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Badge</dt>
                <dd className="font-mono">{emp.badgeId}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Département</dt>
                <dd>{emp.department}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Solde congés</dt>
                <dd className="font-semibold">{emp.leaveBalance} j</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Embauche</dt>
                <dd>{new Date(emp.hireDate).toLocaleDateString("fr-FR")}</dd>
              </div>
            </dl>
            <Link
              to={`/hr/employees/${emp.id}`}
              className="block mt-4 text-sm text-primary hover:underline"
            >
              Voir le profil complet →
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HRRequestDetail;
