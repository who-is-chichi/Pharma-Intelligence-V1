import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { Toaster } from "./components/ui/sonner";

// Layouts
import { PublicLayout } from "./components/layouts/PublicLayout";
import { AppLayout } from "./components/layouts/AppLayout";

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleEmailVerification = (email: string) => {
    setUserEmail(email);
  };

  // Protected Route Component
  function ProtectedRoute({ children }: { children: React.ReactNode }) {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return <AppLayout onLogout={handleLogout}>{children}</AppLayout>;
  }

  // Auth Route Component (redirect to app if already logged in)
  function AuthRoute({ children }: { children: React.ReactNode }) {
    if (isAuthenticated) {
      return <Navigate to="/app/dashboard" replace />;
    }
    return <>{children}</>;
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <Homepage />
              </PublicLayout>
            }
          />
          <Route
            path="/features"
            element={
              <PublicLayout>
                <Features />
              </PublicLayout>
            }
          />
          <Route
            path="/pricing"
            element={
              <PublicLayout>
                <Pricing />
              </PublicLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PublicLayout>
                <About />
              </PublicLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PublicLayout>
                <Contact />
              </PublicLayout>
            }
          />
          <Route
            path="/terms"
            element={
              <PublicLayout>
                <Terms />
              </PublicLayout>
            }
          />
          <Route
            path="/privacy"
            element={
              <PublicLayout>
                <Privacy />
              </PublicLayout>
            }
          />

          {/* Auth Routes */}
          <Route
            path="/login"
            element={
              <AuthRoute>
                <Auth
                  onAuthSuccess={handleAuthSuccess}
                  onForgotPassword={() => window.location.href = "/reset-password"}
                />
              </AuthRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <AuthRoute>
                <Auth
                  onAuthSuccess={handleAuthSuccess}
                  onForgotPassword={() => window.location.href = "/reset-password"}
                />
              </AuthRoute>
            }
          />
          <Route
            path="/reset-password"
            element={
              <AuthRoute>
                <PasswordReset
                  onBackToLogin={() => window.location.href = "/login"}
                  onResetSuccess={() => window.location.href = "/login"}
                />
              </AuthRoute>
            }
          />
          <Route
            path="/verify-email"
            element={
              <AuthRoute>
                <EmailVerification
                  email={userEmail}
                  onContinue={handleAuthSuccess}
                  onResendEmail={() => handleEmailVerification(userEmail)}
                />
              </AuthRoute>
            }
          />

          {/* Protected App Routes */}
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <Navigate to="/app/dashboard" replace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/dashboard"
            element={
              <ProtectedRoute>
                <DashboardExecutive />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/signals"
            element={
              <ProtectedRoute>
                <SignalsFeed />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/copilot"
            element={
              <ProtectedRoute>
                <Copilot />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/scenario"
            element={
              <ProtectedRoute>
                <ScenarioLab />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/benchmarks"
            element={
              <ProtectedRoute>
                <Benchmarks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/dossiers"
            element={
              <ProtectedRoute>
                <Dossiers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/alerts"
            element={
              <ProtectedRoute>
                <Alerts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/team"
            element={
              <ProtectedRoute>
                <TeamSettings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/billing"
            element={
              <ProtectedRoute>
                <Billing />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Toast Notifications */}
        <Toaster />
      </BrowserRouter>
    </div>
  );
}
