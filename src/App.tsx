import { useState, useEffect } from "react";
import { AppSidebar } from "./components/AppSidebar";
import { TopBar } from "./components/TopBar";
import { Auth } from "./components/views/Auth";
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
import { Toaster } from "./components/ui/sonner";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./components/ui/sheet";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView("dashboard");
  };

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <DashboardExecutive />;
      case "home":
        return <SignalsFeed />;
      case "copilot":
        return <Copilot />;
      case "scenario":
        return <ScenarioLab />;
      case "benchmarks":
        return <Benchmarks />;
      case "dossiers":
        return <Dossiers />;
      case "alerts":
        return <Alerts />;
      case "settings":
        return <Settings />;
      case "profile":
        return <Profile />;
      case "team-settings":
        return <TeamSettings />;
      case "billing":
        return <Billing />;
      default:
        return <DashboardExecutive />;
    }
  };

  // Show Auth screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="dark min-h-screen bg-background text-foreground">
        <Auth onAuthSuccess={handleAuthSuccess} />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <div className="flex h-screen">
        {/* Desktop Sidebar */}
        {!isMobile && <AppSidebar currentView={currentView} onViewChange={handleViewChange} />}

        {/* Mobile Sidebar */}
        {isMobile && (
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetContent side="left" className="p-0 w-64">
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
                <SheetDescription>Navigate between different sections of the application</SheetDescription>
              </SheetHeader>
              <AppSidebar currentView={currentView} onViewChange={handleViewChange} />
            </SheetContent>
          </Sheet>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <TopBar 
            currentView={currentView} 
            onViewChange={handleViewChange}
            isMobile={isMobile}
            onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            onLogout={handleLogout}
          />

          {/* View Content */}
          <div className="flex-1 min-h-0">
            {renderView()}
          </div>
        </div>
      </div>

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
