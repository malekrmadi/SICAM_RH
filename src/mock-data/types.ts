export type Department = "Production" | "Logistique" | "Qualité" | "Maintenance" | "RH";

export type RequestType =
  | "Fiche de paie"
  | "Attestation de travail"
  | "Demande de congé"
  | "Réclamation"
  | "Autre";

export type RequestStatus = "En attente" | "En cours" | "Terminé" | "Refusé";
export type Priority = "Basse" | "Normale" | "Haute";

export interface Employee {
  id: string;
  badgeId: string;
  fullName: string;
  department: Department;
  position: string;
  leaveBalance: number;
  hireDate: string;
}

export interface Message {
  id: string;
  author: "employee" | "hr";
  authorName: string;
  text: string;
  date: string;
}

export interface HRRequest {
  id: string;
  employeeId: string;
  type: RequestType;
  status: RequestStatus;
  priority: Priority;
  date: string;
  subject: string;
  messages: Message[];
}

export interface DocumentItem {
  id: string;
  employeeId: string;
  name: string;
  type: "PDF";
  date: string;
  sizeKb: number;
  relatedRequestId?: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  audience: "Tous" | Department;
  author: string;
}

export interface NotificationItem {
  id: string;
  employeeId: string;
  text: string;
  date: string;
  read: boolean;
}
