import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import {
  announcements as initialAnnouncements,
  documents as initialDocuments,
  employees,
  notifications as initialNotifications,
  requests as initialRequests,
} from "@/mock-data/data";
import type {
  Announcement,
  DocumentItem,
  Employee,
  HRRequest,
  Message,
  NotificationItem,
  RequestStatus,
  RequestType,
  Priority,
} from "@/mock-data/types";

interface AppContextValue {
  employees: Employee[];
  requests: HRRequest[];
  documents: DocumentItem[];
  announcements: Announcement[];
  notifications: NotificationItem[];
  // request actions
  createRequest: (input: { employeeId: string; type: RequestType; subject: string; message?: string; priority?: Priority }) => HRRequest;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  addMessage: (requestId: string, msg: Omit<Message, "id" | "date">) => void;
  // documents
  addDocument: (doc: Omit<DocumentItem, "id" | "date" | "type" | "sizeKb"> & { sizeKb?: number }) => void;
  // announcements
  addAnnouncement: (a: Omit<Announcement, "id" | "date">) => void;
  // notifications
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

let _id = 1000;
const nextId = (prefix: string) => `${prefix}${++_id}`;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [requests, setRequests] = useState<HRRequest[]>(initialRequests);
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const value = useMemo<AppContextValue>(() => ({
    employees,
    requests,
    documents,
    announcements,
    notifications,
    createRequest: ({ employeeId, type, subject, message, priority = "Normale" }) => {
      const emp = employees.find(e => e.id === employeeId);
      const req: HRRequest = {
        id: nextId("r"),
        employeeId,
        type,
        status: "En attente",
        priority,
        date: new Date().toISOString(),
        subject,
        messages: message
          ? [{ id: nextId("m"), author: "employee", authorName: emp?.fullName ?? "Employé", text: message, date: new Date().toISOString() }]
          : [],
      };
      setRequests(prev => [req, ...prev]);
      setNotifications(prev => [
        { id: nextId("n"), employeeId, text: `Votre demande "${subject}" a été enregistrée.`, date: new Date().toISOString(), read: false },
        ...prev,
      ]);
      return req;
    },
    updateRequestStatus: (id, status) => {
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
      const req = requests.find(r => r.id === id);
      if (req) {
        setNotifications(prev => [
          { id: nextId("n"), employeeId: req.employeeId, text: `Votre demande "${req.subject}" est maintenant ${status}.`, date: new Date().toISOString(), read: false },
          ...prev,
        ]);
      }
    },
    addMessage: (requestId, msg) => {
      setRequests(prev => prev.map(r => r.id === requestId
        ? { ...r, messages: [...r.messages, { ...msg, id: nextId("m"), date: new Date().toISOString() }] }
        : r));
    },
    addDocument: (doc) => {
      setDocuments(prev => [
        { id: nextId("d"), date: new Date().toISOString(), type: "PDF", sizeKb: doc.sizeKb ?? 120, ...doc },
        ...prev,
      ]);
      setNotifications(prev => [
        { id: nextId("n"), employeeId: doc.employeeId, text: `Nouveau document disponible : ${doc.name}`, date: new Date().toISOString(), read: false },
        ...prev,
      ]);
    },
    addAnnouncement: (a) => {
      setAnnouncements(prev => [{ id: nextId("a"), date: new Date().toISOString(), ...a }, ...prev]);
    },
    markNotificationRead: (id) => {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    },
  }), [requests, documents, announcements, notifications]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
