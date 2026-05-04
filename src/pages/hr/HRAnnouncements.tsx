import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Send } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { toast } from "sonner";

const HRAnnouncements = () => {
  const { announcements, addAnnouncement } = useApp();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState<any>("Tous");

  const submit = () => {
    if (!title.trim() || !body.trim()) return;
    addAnnouncement({ title, body, audience, author: "Direction RH" });
    setTitle(""); setBody(""); setAudience("Tous");
    toast.success("Annonce publiée");
  };

  return (
    <div className="p-8 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold">Communication interne</h1>
        <p className="text-sm text-muted-foreground">Module désactivé (présentation SICAM).</p>
      </div>

      <Card className="p-6">
        <p className="text-sm text-muted-foreground">
          Pour cette version, le module “Annonces” est volontairement masqué afin de garder l’application focalisée sur les flux
          essentiels (demandes, documents, employés).
        </p>
      </Card>
    </div>
  );
};

export default HRAnnouncements;
