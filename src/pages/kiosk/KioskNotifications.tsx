import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Bell, Inbox } from "lucide-react";
import { relativeTime } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const KioskNotifications = () => {
  const { kioskEmployee } = useAuth();
  const { notifications, markNotificationRead } = useApp();
  if (!kioskEmployee) return null;

  const myNotifs = notifications.filter(n => n.employeeId === kioskEmployee.id)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Notifications</h1>
        <p className="text-muted-foreground">{myNotifs.filter(n => !n.read).length} non lue(s)</p>
      </div>

      {myNotifs.length === 0 ? (
        <Card className="p-12 text-center">
          <Inbox className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">Aucune notification.</p>
        </Card>
      ) : (
        <Card>
          <ul className="divide-y divide-border">
            {myNotifs.map(n => (
              <li key={n.id} className={cn("p-5 flex items-start gap-4", !n.read && "bg-primary/5")}>
                <div className={cn("h-10 w-10 rounded-full flex items-center justify-center shrink-0",
                  n.read ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground")}>
                  <Bell className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className={cn("text-sm", !n.read && "font-semibold")}>{n.text}</p>
                  <p className="text-xs text-muted-foreground mt-1">{relativeTime(n.date)}</p>
                </div>
                {!n.read && (
                  <Button variant="ghost" size="sm" onClick={() => markNotificationRead(n.id)}>
                    Marquer lu
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
};

export default KioskNotifications;
