import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { AppProvider } from "@/context/AppContext";
import { KioskI18nProvider } from "@/i18n/KioskI18nContext";

import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound.tsx";

import HRLogin from "./pages/hr/HRLogin";
import HRLayout from "./layouts/HRLayout";
import HRDashboard from "./pages/hr/HRDashboard";
import HRRequestsByType from "./pages/hr/HRRequestsByType";
import HRRequestDetail from "./pages/hr/HRRequestDetail";
import HREmployees from "./pages/hr/HREmployees";
import HREmployeeDetail from "./pages/hr/HREmployeeDetail";

import KioskLogin from "./pages/kiosk/KioskLogin";
import KioskLayout from "./layouts/KioskLayout";
import KioskHome from "./pages/kiosk/KioskHome";
import KioskRequests from "./pages/kiosk/KioskRequests";
import KioskDocuments from "./pages/kiosk/KioskDocuments";
import KioskLoan from "./pages/kiosk/KioskLoan";
import KioskDocumentRequest from "./pages/kiosk/KioskDocumentRequest";
import KioskProcedures from "./pages/kiosk/KioskProcedures";
import KioskClaimSuggestion from "./pages/kiosk/KioskClaimSuggestion";
import KioskConfirmation from "./pages/kiosk/KioskConfirmation";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <AppProvider>
          <KioskI18nProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Landing />} />

                {/* HR */}
                <Route path="/hr/login" element={<HRLogin />} />
                <Route path="/hr" element={<HRLayout />}>
                  <Route index element={<HRDashboard />} />
                  <Route path="payslips" element={<HRRequestsByType type="Fiche de paie" />} />
                  <Route path="certificates" element={<HRRequestsByType type="Attestation de travail" />} />
                  <Route path="leaves" element={<HRRequestsByType type="Demande de congé" />} />
                  <Route path="claims" element={<HRRequestsByType type="Réclamation" />} />
                  <Route path="others" element={<HRRequestsByType type="Autre" />} />
                  <Route path="requests/:id" element={<HRRequestDetail />} />
                <Route path="announcements" element={<Navigate to="/hr" replace />} />
                  <Route path="employees" element={<HREmployees />} />
                  <Route path="employees/:id" element={<HREmployeeDetail />} />
                </Route>

                {/* Kiosk */}
                <Route path="/kiosk" element={<KioskLogin />} />
                <Route path="/kiosk" element={<KioskLayout />}>
                  <Route path="home" element={<KioskHome />} />
                  <Route path="payslip" element={<KioskDocuments />} />
                  <Route path="loan" element={<KioskLoan />} />
                  <Route path="document-request" element={<KioskDocumentRequest />} />
                  <Route path="procedures" element={<KioskProcedures />} />
                  <Route path="claim" element={<KioskClaimSuggestion />} />
                  <Route path="requests" element={<KioskRequests />} />
                  <Route path="confirm" element={<KioskConfirmation />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </KioskI18nProvider>
        </AppProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
