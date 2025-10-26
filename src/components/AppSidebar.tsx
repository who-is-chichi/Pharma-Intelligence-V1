import {
  LayoutDashboard,
  Home,
  Sparkles,
  FlaskConical,
  BarChart3,
  FileText,
  Bell,
  Settings,
} from "lucide-react";
import { Button } from "./ui/button";

interface AppSidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "home", label: "Signals Feed", icon: Home },
  { id: "copilot", label: "Copilot", icon: Sparkles },
  { id: "scenario", label: "Scenario Lab", icon: FlaskConical },
  { id: "benchmarks", label: "Benchmarks", icon: BarChart3 },
  { id: "dossiers", label: "Dossiers", icon: FileText },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

export function AppSidebar({ currentView, onViewChange }: AppSidebarProps) {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border h-screen flex flex-col shadow-xl">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border bg-background-elevated">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] flex items-center justify-center shadow-lg">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold">Pharma Intelligence</div>
            <div className="text-xs text-muted-foreground">Strategic Platform</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <div key={item.id} className="relative">
              {/* Active indicator with glow */}
              {isActive && (
                <div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-9 bg-gradient-to-b from-[#0072B1] to-[#00BFA5] rounded-r-full transition-all duration-300" 
                  style={{ boxShadow: '0 0 12px rgba(0, 114, 177, 0.5)' }}
                />
              )}
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 transition-all duration-200 ${
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-md border-l-2 border-[#0072B1]" 
                    : "hover:bg-sidebar-accent/50 hover:border-l-2 hover:border-sidebar-border"
                }`}
                onClick={() => onViewChange(item.id)}
              >
                <Icon className={`h-4 w-4 transition-colors ${isActive ? "text-[#0072B1]" : "text-muted-foreground"}`} />
                <span className={isActive ? "font-semibold" : ""}>{item.label}</span>
              </Button>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live • Synced 2m ago</span>
        </div>
      </div>
    </div>
  );
}
