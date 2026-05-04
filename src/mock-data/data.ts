import type {
  Announcement,
  DocumentItem,
  Employee,
  HRRequest,
  NotificationItem,
} from "./types";

export const employees: Employee[] = [
  { id: "e1", badgeId: "SC-1042", fullName: "Karim Benali", department: "Production", position: "Opérateur ligne 3", leaveBalance: 12, hireDate: "2019-03-12" },
  { id: "e2", badgeId: "SC-1078", fullName: "Yasmine Haddad", department: "Qualité", position: "Technicienne qualité", leaveBalance: 18, hireDate: "2021-06-01" },
  { id: "e3", badgeId: "SC-1101", fullName: "Mohamed Saïdi", department: "Maintenance", position: "Électromécanicien", leaveBalance: 7, hireDate: "2017-11-23" },
  { id: "e4", badgeId: "SC-1133", fullName: "Amina Khelifi", department: "Logistique", position: "Cariste", leaveBalance: 21, hireDate: "2022-02-14" },
  { id: "e5", badgeId: "SC-1167", fullName: "Sami Trabelsi", department: "Production", position: "Chef d'équipe", leaveBalance: 9, hireDate: "2015-09-04" },
  { id: "e6", badgeId: "SC-1189", fullName: "Leïla Mansouri", department: "RH", position: "Assistante RH", leaveBalance: 15, hireDate: "2020-01-20" },
  { id: "e7", badgeId: "SC-1204", fullName: "Hichem Brahimi", department: "Production", position: "Opérateur conditionnement", leaveBalance: 11, hireDate: "2018-07-30" },
  { id: "e8", badgeId: "SC-1221", fullName: "Sonia Cherif", department: "Qualité", position: "Auditrice interne", leaveBalance: 20, hireDate: "2021-10-11" },
  { id: "e9", badgeId: "SC-1245", fullName: "Walid Gharbi", department: "Maintenance", position: "Technicien froid", leaveBalance: 5, hireDate: "2016-04-05" },
  { id: "e10", badgeId: "SC-1267", fullName: "Rania Belkacem", department: "Logistique", position: "Agent expédition", leaveBalance: 14, hireDate: "2023-01-09" },
  { id: "e11", badgeId: "SC-1290", fullName: "Nabil Aouadi", department: "Production", position: "Opérateur ligne 1", leaveBalance: 8, hireDate: "2019-08-17" },
  { id: "e12", badgeId: "SC-1312", fullName: "Imen Daoud", department: "Production", position: "Opératrice ligne 2", leaveBalance: 16, hireDate: "2020-05-03" },
  { id: "e13", badgeId: "SC-1334", fullName: "Tarek Mahjoub", department: "Maintenance", position: "Chef maintenance", leaveBalance: 22, hireDate: "2014-12-01" },
];

const today = new Date();
const daysAgo = (n: number) => new Date(today.getTime() - n * 86400000).toISOString();

export const requests: HRRequest[] = [
  {
    id: "r1", employeeId: "e1", type: "Fiche de paie", status: "Terminé", priority: "Normale",
    date: daysAgo(2), subject: "Fiche de paie Mars 2026",
    messages: [
      { id: "m1", author: "employee", authorName: "Karim Benali", text: "Bonjour, je souhaite récupérer ma fiche de paie de mars.", date: daysAgo(2) },
      { id: "m2", author: "hr", authorName: "Leïla Mansouri", text: "Bonjour Karim, votre fiche est disponible en téléchargement.", date: daysAgo(1) },
    ],
  },
  {
    id: "r2", employeeId: "e3", type: "Demande de congé", status: "En attente", priority: "Haute",
    date: daysAgo(1), subject: "Congé du 12 au 20 mai",
    messages: [
      { id: "m3", author: "employee", authorName: "Mohamed Saïdi", text: "Demande de congé pour raisons familiales.", date: daysAgo(1) },
    ],
  },
  {
    id: "r3", employeeId: "e2", type: "Attestation de travail", status: "En cours", priority: "Normale",
    date: daysAgo(3), subject: "Attestation pour banque",
    messages: [
      { id: "m4", author: "employee", authorName: "Yasmine Haddad", text: "Besoin d'une attestation pour dossier bancaire.", date: daysAgo(3) },
      { id: "m5", author: "hr", authorName: "Leïla Mansouri", text: "Document en préparation.", date: daysAgo(2) },
    ],
  },
  {
    id: "r4", employeeId: "e4", type: "Réclamation", status: "Refusé", priority: "Basse",
    date: daysAgo(7), subject: "Erreur prime de transport",
    messages: [
      { id: "m6", author: "employee", authorName: "Amina Khelifi", text: "Ma prime de transport est incorrecte.", date: daysAgo(7) },
      { id: "m7", author: "hr", authorName: "Leïla Mansouri", text: "Après vérification, le montant est conforme à la convention.", date: daysAgo(5) },
    ],
  },
  {
    id: "r5", employeeId: "e5", type: "Demande de congé", status: "En cours", priority: "Normale",
    date: daysAgo(4), subject: "Congé du 05 au 09 juin",
    messages: [
      { id: "m8", author: "employee", authorName: "Sami Trabelsi", text: "Demande de 5 jours de congé.", date: daysAgo(4) },
    ],
  },
  {
    id: "r6", employeeId: "e7", type: "Fiche de paie", status: "En attente", priority: "Normale",
    date: daysAgo(0), subject: "Fiche de paie Mars 2026",
    messages: [
      { id: "m9", author: "employee", authorName: "Hichem Brahimi", text: "Demande de fiche de paie.", date: daysAgo(0) },
    ],
  },
  {
    id: "r7", employeeId: "e9", type: "Autre", status: "En cours", priority: "Haute",
    date: daysAgo(2), subject: "Mise à jour situation familiale",
    messages: [
      { id: "m10", author: "employee", authorName: "Walid Gharbi", text: "Naissance de mon enfant, mise à jour dossier.", date: daysAgo(2) },
      { id: "m11", author: "hr", authorName: "Leïla Mansouri", text: "Félicitations ! Merci de fournir l'extrait de naissance.", date: daysAgo(1) },
    ],
  },
  {
    id: "r8", employeeId: "e1", type: "Attestation de travail", status: "Terminé", priority: "Normale",
    date: daysAgo(15), subject: "Attestation pour visa",
    messages: [
      { id: "m12", author: "employee", authorName: "Karim Benali", text: "Attestation pour démarches consulaires.", date: daysAgo(15) },
      { id: "m13", author: "hr", authorName: "Leïla Mansouri", text: "Document délivré.", date: daysAgo(13) },
    ],
  },
  {
    id: "r9", employeeId: "e10", type: "Demande de congé", status: "Terminé", priority: "Normale",
    date: daysAgo(20), subject: "Congé annuel",
    messages: [
      { id: "m14", author: "employee", authorName: "Rania Belkacem", text: "10 jours en avril.", date: daysAgo(20) },
      { id: "m15", author: "hr", authorName: "Leïla Mansouri", text: "Validé.", date: daysAgo(18) },
    ],
  },
  {
    id: "r10", employeeId: "e11", type: "Réclamation", status: "En attente", priority: "Haute",
    date: daysAgo(0), subject: "Conditions vestiaires",
    messages: [
      { id: "m16", author: "employee", authorName: "Nabil Aouadi", text: "Casiers défectueux dans le vestiaire H.", date: daysAgo(0) },
    ],
  },
];

export const documents: DocumentItem[] = [
  // Bulletins de paie (kiosque)
  { id: "d1", employeeId: "e1", name: "Fiche_paie_Avril_2026.pdf", type: "PDF", date: daysAgo(0), sizeKb: 148 },
  { id: "d2", employeeId: "e1", name: "Fiche_paie_Mars_2026.pdf", type: "PDF", date: daysAgo(30), sizeKb: 145, relatedRequestId: "r1" },
  { id: "d3", employeeId: "e1", name: "Fiche_paie_Fevrier_2026.pdf", type: "PDF", date: daysAgo(60), sizeKb: 144 },
  { id: "d4", employeeId: "e1", name: "Fiche_paie_Janvier_2026.pdf", type: "PDF", date: daysAgo(90), sizeKb: 143 },

  { id: "d5", employeeId: "e7", name: "Fiche_paie_Mars_2026.pdf", type: "PDF", date: daysAgo(28), sizeKb: 141, relatedRequestId: "r6" },
  { id: "d6", employeeId: "e7", name: "Fiche_paie_Fevrier_2026.pdf", type: "PDF", date: daysAgo(58), sizeKb: 140 },
  { id: "d7", employeeId: "e7", name: "Fiche_paie_Janvier_2026.pdf", type: "PDF", date: daysAgo(88), sizeKb: 139 },

  // Autres documents (RH) — gardés pour l’admin / futures vues, mais pas affichés dans l’écran “Bulletin de paie”
  { id: "d8", employeeId: "e1", name: "Attestation_travail_2026.pdf", type: "PDF", date: daysAgo(13), sizeKb: 98, relatedRequestId: "r8" },
  { id: "d9", employeeId: "e2", name: "Attestation_banque.pdf", type: "PDF", date: daysAgo(2), sizeKb: 88, relatedRequestId: "r3" },
];

export const announcements: Announcement[] = [
  { id: "a1", title: "Réunion sécurité obligatoire", body: "Tous les employés de la production sont convoqués vendredi à 14h en salle B.", date: daysAgo(1), audience: "Production", author: "Direction RH" },
  { id: "a2", title: "Changement d'horaires été", body: "À partir du 1er juin, horaires d'été : 7h–15h pour la production.", date: daysAgo(3), audience: "Tous", author: "Direction RH" },
  { id: "a3", title: "Audit qualité ISO 22000", body: "Audit prévu lundi prochain. Préparez vos documents qualité.", date: daysAgo(5), audience: "Qualité", author: "Direction Qualité" },
  { id: "a4", title: "Visite médicale annuelle", body: "Inscrivez-vous au secrétariat RH avant le 30 du mois.", date: daysAgo(7), audience: "Tous", author: "Direction RH" },
];

export const notifications: NotificationItem[] = [
  { id: "n1", employeeId: "e1", text: "Votre fiche de paie est prête.", date: daysAgo(1), read: false },
  { id: "n2", employeeId: "e1", text: "Votre demande #r1 a été traitée.", date: daysAgo(1), read: false },
  { id: "n3", employeeId: "e1", text: "Nouvelle annonce : Changement d'horaires été.", date: daysAgo(3), read: true },
  { id: "n4", employeeId: "e3", text: "Votre demande de congé est en cours d'étude.", date: daysAgo(0), read: false },
  { id: "n5", employeeId: "e2", text: "Votre attestation est en préparation.", date: daysAgo(2), read: true },
];
