import { Link } from "react-router-dom";
import { Building2, Monitor } from "lucide-react";
import { SicamLogo } from "@/components/SicamLogo";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="container py-4 flex items-center justify-between">
          <SicamLogo />
          <span className="text-xs text-muted-foreground">Plateforme RH industrielle • v1.0</span>
        </div>
      </header>

      <main className="flex-1 container py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary rounded-md mb-4">
            SICAM
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Digitalisez vos interactions <span className="text-primary">RH usine</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Une plateforme unifiée pour le département RH et les bornes interactives en atelier.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Link
            to="/hr/login"
            className="group bg-card border border-border rounded-xl p-8 hover:border-primary hover:shadow-lg transition-all"
          >
            <div className="h-12 w-12 rounded-lg bg-foreground text-background flex items-center justify-center mb-5">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Espace RH</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Tableau de bord, gestion des demandes, documents, annonces et employés.
            </p>
            <span className="text-sm font-medium text-primary group-hover:underline">
              Connexion administrateur →
            </span>
          </Link>

          <Link
            to="/kiosk"
            className="group bg-card border border-border rounded-xl p-8 hover:border-primary hover:shadow-lg transition-all"
          >
            <div className="h-12 w-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center mb-5">
              <Monitor className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Borne Employé</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Interface tactile en mode kiosk : badge, demandes, documents, impression.
            </p>
            <span className="text-sm font-medium text-primary group-hover:underline">
              Lancer la borne →
            </span>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto mt-10 p-4 rounded-lg bg-muted/50 border border-border text-sm text-muted-foreground">
          <strong className="text-foreground">Démo :</strong> Espace RH — n'importe quel email + mot de passe (3+ caractères). 
          Borne — utilisez un badge ex. <code className="px-1.5 py-0.5 bg-card rounded border border-border">SC-1042</code>, <code className="px-1.5 py-0.5 bg-card rounded border border-border">SC-1078</code>.
        </div>
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SICAM — Plateforme RH interne
      </footer>
    </div>
  );
};

export default Landing;
