import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { Search, Calendar, ChevronDown, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "./ui/dropdown-menu";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";

interface TopBarProps {
  currentView?: string;
  onViewChange?: (view: string) => void;
  isMobile?: boolean;
  onMobileMenuToggle?: () => void;
}

export function TopBar({ currentView, onViewChange, isMobile, onMobileMenuToggle }: TopBarProps = {}) {
  const { logout } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("30");
  const [workspace, setWorkspace] = useState("oncology-a");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const searchResults = [
    { type: "Signal", title: "Competitor B announces Phase III enrollment", category: "Recent" },
    { type: "Signal", title: "CMS draft coverage decision", category: "Recent" },
    { type: "Dossier", title: "Competitor B Analysis Q4 2025", category: "Documents" },
    { type: "Action", title: "Create new scenario", category: "Actions" },
    { type: "Action", title: "Export benchmark report", category: "Actions" },
  ].filter(item => 
    searchQuery.length === 0 || 
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="h-14 sm:h-16 bg-card/95 backdrop-blur-xl border-b border-border/50 px-2 sm:px-3 md:px-6 flex items-center justify-between sticky top-0 z-50" 
      style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}
    >
      {/* Mobile Menu Button */}
      {isMobile && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onMobileMenuToggle}
          className="mr-1 sm:mr-2 lg:hidden p-2"
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}

      {/* Search */}
      <div className="flex-1 max-w-xl hidden lg:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          <Input
            placeholder="Search signals, dossiers, or ask a question..."
            className="pl-9 pr-20 bg-input border-border/50 hover:border-[#0072B1]/50 focus:border-[#0072B1] transition-all shadow-sm"
            onClick={() => setSearchOpen(true)}
            readOnly
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-muted/50 text-muted-foreground text-xs">
            <span>⌘</span>
            <span>K</span>
          </div>
        </div>
      </div>
      
      <CommandDialog 
        open={searchOpen} 
        onOpenChange={setSearchOpen}
        title="Search"
        description="Search for signals, dossiers, or ask questions"
      >
        <CommandInput 
          placeholder="Search signals, dossiers, or ask a question..." 
          value={searchQuery}
          onValueChange={setSearchQuery}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Recent">
            {searchResults.filter(r => r.category === "Recent").map((result, i) => (
              <CommandItem key={i} onSelect={() => setSearchOpen(false)}>
                <span className="mr-2 text-xs text-muted-foreground">{result.type}</span>
                {result.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Documents">
            {searchResults.filter(r => r.category === "Documents").map((result, i) => (
              <CommandItem key={i} onSelect={() => setSearchOpen(false)}>
                <span className="mr-2 text-xs text-muted-foreground">{result.type}</span>
                {result.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Actions">
            {searchResults.filter(r => r.category === "Actions").map((result, i) => (
              <CommandItem key={i} onSelect={() => setSearchOpen(false)}>
                <span className="mr-2 text-xs text-muted-foreground">{result.type}</span>
                {result.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      {/* Mobile Search Icon */}
      {isMobile && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setSearchOpen(true)}
          className="lg:hidden p-2"
        >
          <Search className="h-5 w-5" />
        </Button>
      )}

      {/* Controls */}
      <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
        {/* Date Range */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-1 sm:gap-2 transition-all hover:shadow-md hover:border-primary/50 text-xs sm:text-sm px-2 sm:px-3">
              <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Last {dateRange} days</span>
              <span className="sm:hidden">{dateRange}d</span>
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 shadow-xl">
            <DropdownMenuLabel>Time Range</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={dateRange} onValueChange={setDateRange}>
              <DropdownMenuRadioItem value="7">Last 7 days</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="30">Last 30 days</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="60">Last 60 days</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="90">Last 90 days</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="180">Last 6 months</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="365">Last year</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* TA/Brand Switcher - Hidden on mobile */}
        <Button variant="outline" size="sm" className="gap-2 transition-all hover:shadow-md hover:border-primary/50 hidden lg:flex">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>Oncology / Drug A</span>
          <ChevronDown className="h-3 w-3 opacity-50" />
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 hover:bg-accent/50 transition-all p-1 sm:p-2">
              <Avatar className="h-6 w-6 sm:h-7 sm:w-7 ring-2 ring-primary/20">
                <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-primary-foreground text-xs">
                  JD
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="h-3 w-3 opacity-50 hidden sm:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 shadow-xl">
            <DropdownMenuLabel>
              <div>John Doe</div>
              <div className="text-xs text-muted-foreground">Chief Strategy Officer</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onViewChange?.("profile")}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onViewChange?.("team-settings")}>Team Settings</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onViewChange?.("billing")}>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-red-400 focus:text-red-400 focus:bg-red-500/10">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
