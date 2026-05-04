import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const HREmployees = () => {
  const { employees, requests } = useApp();
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("all");

  const list = employees.filter(e => {
    const matchSearch = !search || e.fullName.toLowerCase().includes(search.toLowerCase()) || e.badgeId.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === "all" || e.department === dept;
    return matchSearch && matchDept;
  });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Employés</h1>
        <p className="text-sm text-muted-foreground">{list.length} employé(s)</p>
      </div>

      <Card className="p-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Rechercher nom ou badge…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select value={dept} onValueChange={setDept}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous départements</SelectItem>
              <SelectItem value="Production">Production</SelectItem>
              <SelectItem value="Logistique">Logistique</SelectItem>
              <SelectItem value="Qualité">Qualité</SelectItem>
              <SelectItem value="Maintenance">Maintenance</SelectItem>
              <SelectItem value="RH">RH</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map(e => {
          const reqCount = requests.filter(r => r.employeeId === e.id).length;
          return (
            <Link key={e.id} to={`/hr/employees/${e.id}`} className="block">
            <Card className="p-5 h-full hover:border-primary hover:shadow-md transition-all cursor-pointer">

              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                  {e.fullName.split(" ").map(s => s[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <div className="font-medium truncate">{e.fullName}</div>
                  <div className="text-xs text-muted-foreground truncate">{e.position}</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Badge</span>
                <span className="font-mono">{e.badgeId}</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Département</span>
                <Badge variant="outline">{e.department}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Solde congés</span>
                <span className="font-semibold">{e.leaveBalance} j</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Demandes</span>
                <span>{reqCount}</span>
              </div>
            </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default HREmployees;
