import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { ProtectedLayout, AuthLayout, PublicLayoutRoute } from "./routes";

// Public Pages
import { Homepage } from "./components/views/public/Homepage";
import { Pricing } from "./components/views/public/Pricing";
import { Features } from "./components/views/public/Features";
import { Contact } from "./components/views/public/Contact";
import { About } from "./components/views/public/About";
import { Terms } from "./components/views/public/Terms";
import { Privacy } from "./components/views/public/Privacy";

// Auth Pages
import { Auth } from "./components/views/Auth";
import { PasswordReset } from "./components/views/PasswordReset";
import { EmailVerification } from "./components/views/EmailVerification";

// Protected App Pages
import { DashboardExecutive } from "./components/views/DashboardExecutive";
import { SignalsFeed } from "./components/views/SignalsFeed";
import { Copilot } from "./components/views/Copilot";
import { ScenarioLab } from "./components/views/ScenarioLab";
import { Benchmarks } from "./components/views/Benchmarks";
import { Dossiers } from "./components/views/Dossiers";
import { Alerts } from "./components/views/Alerts";
import { Settings } from "./components/views/Settings";
import { Profile } from "./components/views/Profile";
import { TeamSettings } from "./components/views/TeamSettings";
import { Billing } from "./components/views/Billing";

export default function App() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <BrowserRouter>
        <Routes>
          {/* Public routes wrapped in PublicLayout */}
          <Route element={<PublicLayoutRoute />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Route>

          {/* Auth routes -- redirect to app if already logged in */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Auth />} />
            <Route path="/signup" element={<Auth />} />
            <Route path="/reset-password" element={<PasswordReset />} />
            <Route path="/verify-email" element={<EmailVerification />} />
          </Route>

          {/* Protected app routes -- redirect to login if not authenticated */}
          <Route path="/app" element={<ProtectedLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardExecutive />} />
            <Route path="signals" element={<SignalsFeed />} />
            <Route path="copilot" element={<Copilot />} />
            <Route path="scenario" element={<ScenarioLab />} />
            <Route path="benchmarks" element={<Benchmarks />} />
            <Route path="dossiers" element={<Dossiers />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="team" element={<TeamSettings />} />
            <Route path="billing" element={<Billing />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}
