import { useState, useEffect } from "react";
import { AppSidebar } from "../AppSidebar";
import { TopBar } from "../TopBar";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet";
import { useNavigate, useLocation } from "react-router-dom";

interface AppLayoutProps {
  children: React.ReactNode;
  onLogout: () => void;
}

export function AppLayout({ children, onLogout }: AppLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Map URL paths to view names for the sidebar
  const getCurrentView = () => {
    const path = location.pathname;
    if (path === "/app" || path === "/app/dashboard") return "dashboard";
    if (path.startsWith("/app/signals")) return "home";
    if (path.startsWith("/app/copilot")) return "copilot";
    if (path.startsWith("/app/scenario")) return "scenario";
    if (path.startsWith("/app/benchmarks")) return "benchmarks";
    if (path.startsWith("/app/dossiers")) return "dossiers";
    if (path.startsWith("/app/alerts")) return "alerts";
    if (path.startsWith("/app/settings")) return "settings";
    if (path.startsWith("/app/profile")) return "profile";
    if (path.startsWith("/app/team")) return "team-settings";
    if (path.startsWith("/app/billing")) return "billing";
    return "dashboard";
  };

  const handleViewChange = (view: string) => {
    const pathMap: Record<string, string> = {
      "dashboard": "/app/dashboard",
      "home": "/app/signals",
      "copilot": "/app/copilot",
      "scenario": "/app/scenario",
      "benchmarks": "/app/benchmarks",
      "dossiers": "/app/dossiers",
      "alerts": "/app/alerts",
      "settings": "/app/settings",
      "profile": "/app/profile",
      "team-settings": "/app/team",
      "billing": "/app/billing",
    };

    const path = pathMap[view] || "/app/dashboard";
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const currentView = getCurrentView();

  return (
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
          onLogout={onLogout}
        />

        {/* View Content */}
        <div className="flex-1 min-h-0">
          {children}
        </div>
      </div>
    </div>
  );
}
