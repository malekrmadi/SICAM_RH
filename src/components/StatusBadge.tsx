import { Badge } from "@/components/ui/badge";
import type { RequestStatus, Priority } from "@/mock-data/types";
import { cn } from "@/lib/utils";

export const StatusBadge = ({ status }: { status: RequestStatus }) => {
  const map: Record<RequestStatus, string> = {
    "En attente": "bg-warning/15 text-warning border-warning/30",
    "En cours": "bg-info/15 text-info border-info/30",
    "Terminé": "bg-success/15 text-success border-success/30",
    "Refusé": "bg-destructive/15 text-destructive border-destructive/30",
  };
  return (
    <Badge variant="outline" className={cn("font-medium border", map[status])}>
      <span className={cn("status-dot mr-2",
        status === "En attente" && "bg-warning",
        status === "En cours" && "bg-info",
        status === "Terminé" && "bg-success",
        status === "Refusé" && "bg-destructive",
      )} />
      {status}
    </Badge>
  );
};

export const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const map: Record<Priority, string> = {
    "Basse": "bg-muted text-muted-foreground border-border",
    "Normale": "bg-secondary text-secondary-foreground border-border",
    "Haute": "bg-destructive/10 text-destructive border-destructive/30",
  };
  return <Badge variant="outline" className={cn("border", map[priority])}>{priority}</Badge>;
};
