import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SicamLogo } from "@/components/SicamLogo";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const HRLogin = () => {
  const { loginHR } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("rh@saida-group.com");
  const [password, setPassword] = useState("demo123");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const ok = await loginHR(email, password);
    setLoading(false);
    if (ok) {
      toast.success("Connexion réussie");
      navigate("/hr");
    } else {
      toast.error("Identifiants invalides");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex bg-foreground text-background p-12 flex-col justify-between">
        <SicamLogo className="[&_.text-muted-foreground]:text-background/60 [&_.text-primary]:text-primary" />
        <div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Plateforme RH<br />pour l'industrie agroalimentaire.
          </h1>
          <p className="text-background/70 max-w-md">
            Centralisez les demandes des employés, automatisez les documents et communiquez avec vos équipes en atelier.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-10 max-w-md">
            <div><div className="text-2xl font-bold text-primary">+450</div><div className="text-xs text-background/60">Employés</div></div>
            <div><div className="text-2xl font-bold text-primary">12</div><div className="text-xs text-background/60">Bornes</div></div>
            <div><div className="text-2xl font-bold text-primary">98%</div><div className="text-xs text-background/60">Satisfaction</div></div>
          </div>
        </div>
        <div className="text-xs text-background/50">© SICAM — Confidentiel</div>
      </div>

      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8"><SicamLogo /></div>
          <h2 className="text-2xl font-bold mb-1">Connexion RH</h2>
          <p className="text-sm text-muted-foreground mb-8">Accédez au tableau de bord administrateur.</p>

          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email professionnel</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Se connecter
            </Button>
          </form>

          <div className="mt-6 text-xs text-muted-foreground text-center">
            Démo : n'importe quel email + mot de passe (3+ caractères).
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRLogin;
