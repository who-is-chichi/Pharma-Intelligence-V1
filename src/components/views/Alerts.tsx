import { useState, useMemo } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { UserPlus, Calendar, CheckCircle, AlertCircle, AlertTriangle, Clock, Filter, ArrowUpDown, X } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";
import { toast } from "sonner";

const alerts = [
  {
    id: "1",
    severity: "critical",
    title: "Major payer policy change - immediate action required",
    owner: "Unassigned",
    due: "Oct 25, 2025",
    status: "open",
    sla: "4h remaining",
  },
  {
    id: "2",
    severity: "high",
    title: "Competitor B Phase III results exceed expectations",
    owner: "Sarah Chen",
    due: "Oct 27, 2025",
    status: "in_progress",
    sla: "On track",
  },
  {
    id: "3",
    severity: "medium",
    title: "KOL sentiment shift detected in Q4 conferences",
    owner: "Mike Johnson",
    due: "Oct 30, 2025",
    status: "in_progress",
    sla: "On track",
  },
  {
    id: "4",
    severity: "critical",
    title: "FDA breakthrough designation granted to Competitor C",
    owner: "Unassigned",
    due: "Oct 26, 2025",
    status: "open",
    sla: "12h remaining",
  },
  {
    id: "5",
    severity: "medium",
    title: "Pricing pressure in EU markets",
    owner: "Lisa Wang",
    due: "Nov 1, 2025",
    status: "open",
    sla: "On track",
  },
  {
    id: "6",
    severity: "low",
    title: "Minor updates to CMS reimbursement guidelines",
    owner: "David Lee",
    due: "Nov 5, 2025",
    status: "completed",
    sla: "Completed",
  },
  {
    id: "7",
    severity: "high",
    title: "Real-world evidence publication impacts narrative",
    owner: "Sarah Chen",
    due: "Oct 28, 2025",
    status: "in_progress",
    sla: "On track",
  },
];

export function Alerts() {
  const [severityFilter, setSeverityFilter] = useState<string[]>(["critical", "high", "medium", "low"]);
  const [statusFilter, setStatusFilter] = useState<string[]>(["open", "in_progress", "completed"]);
  const [sortField, setSortField] = useState<string>("severity");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [alertList, setAlertList] = useState(alerts);

  const filteredAndSortedAlerts = useMemo(() => {
    let filtered = alertList.filter(alert => {
      return severityFilter.includes(alert.severity) && statusFilter.includes(alert.status);
    });

    filtered.sort((a, b) => {
      const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      
      let compareValue = 0;
      if (sortField === "severity") {
        compareValue = severityOrder[a.severity as keyof typeof severityOrder] - severityOrder[b.severity as keyof typeof severityOrder];
      } else if (sortField === "due") {
        compareValue = new Date(a.due).getTime() - new Date(b.due).getTime();
      } else if (sortField === "status") {
        compareValue = a.status.localeCompare(b.status);
      }

      return sortDirection === "desc" ? -compareValue : compareValue;
    });

    return filtered;
  }, [alertList, severityFilter, statusFilter, sortField, sortDirection]);

  const activeFiltersCount = 
    (severityFilter.length < 4 ? 1 : 0) +
    (statusFilter.length < 3 ? 1 : 0);

  const clearFilters = () => {
    setSeverityFilter(["critical", "high", "medium", "low"]);
    setStatusFilter(["open", "in_progress", "completed"]);
  };

  const handleAssign = (id: string, assignee: string) => {
    setAlertList(prev => prev.map(alert => 
      alert.id === id ? { ...alert, owner: assignee } : alert
    ));
    toast.success(`Alert assigned to ${assignee}`);
  };

  const handleComplete = (id: string) => {
    setAlertList(prev => prev.map(alert => 
      alert.id === id ? { ...alert, status: "completed", sla: "Completed" } : alert
    ));
    toast.success("Alert marked as completed");
  };

  const handleDismiss = (id: string) => {
    setAlertList(prev => prev.filter(alert => alert.id !== id));
    toast.success("Alert dismissed");
  };

  const toggleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(prev => prev === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getSeverityBadge = (severity: string) => {
    const configs = {
      critical: { label: "Critical", className: "bg-[#E53935]/10 text-[#EF5350] border-[#E53935]/30 shadow-[0_0_10px_rgba(229,57,53,0.2)] font-medium" },
      high: { label: "High", className: "bg-[#FB8C00]/10 text-[#FFA726] border-[#FB8C00]/30 shadow-[0_0_10px_rgba(251,140,0,0.2)] font-medium" },
      medium: { label: "Medium", className: "bg-[#0072B1]/10 text-[#0072B1] border-[#0072B1]/30 shadow-[0_0_10px_rgba(0,114,177,0.2)] font-medium" },
      low: { label: "Low", className: "bg-muted text-muted-foreground border-border font-medium" },
    };
    const config = configs[severity as keyof typeof configs];
    return <Badge className={`${config.className} border`}>{config.label}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      open: { label: "Open", icon: AlertCircle, className: "bg-[#E53935]/10 text-[#EF5350] border-[#E53935]/30 font-medium" },
      in_progress: { label: "In Progress", icon: Clock, className: "bg-[#FB8C00]/10 text-[#FFA726] border-[#FB8C00]/30 font-medium" },
      completed: { label: "Completed", icon: CheckCircle, className: "bg-[#43A047]/10 text-[#66BB6A] border-[#43A047]/30 font-medium" },
    };
    const config = configs[status as keyof typeof configs];
    const Icon = config.icon;
    return (
      <Badge variant="outline" className={config.className}>
        <Icon className="h-3.5 w-3.5 mr-1" />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-gradient">Alerts & Tasks</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage action items and escalations
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {activeFiltersCount > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearFilters}
                className="text-muted-foreground hover:text-foreground font-medium"
              >
                <X className="h-3.5 w-3.5 mr-1" />
                Clear ({activeFiltersCount})
              </Button>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="transition-all hover:shadow-md hover:border-[#0072B1]/50 font-medium">
                  <Filter className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Filter</span> {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-glass">
                <DropdownMenuLabel>Severity</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={severityFilter.includes("critical")}
                  onCheckedChange={(checked) =>
                    setSeverityFilter(prev =>
                      checked ? [...prev, "critical"] : prev.filter(s => s !== "critical")
                    )
                  }
                >
                  <span className="text-[#EF5350] font-medium">● Critical</span>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={severityFilter.includes("high")}
                  onCheckedChange={(checked) =>
                    setSeverityFilter(prev =>
                      checked ? [...prev, "high"] : prev.filter(s => s !== "high")
                    )
                  }
                >
                  <span className="text-[#FFA726] font-medium">● High</span>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={severityFilter.includes("medium")}
                  onCheckedChange={(checked) =>
                    setSeverityFilter(prev =>
                      checked ? [...prev, "medium"] : prev.filter(s => s !== "medium")
                    )
                  }
                >
                  <span className="text-[#0072B1] font-medium">● Medium</span>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={severityFilter.includes("low")}
                  onCheckedChange={(checked) =>
                    setSeverityFilter(prev =>
                      checked ? [...prev, "low"] : prev.filter(s => s !== "low")
                    )
                  }
                >
                  Low
                </DropdownMenuCheckboxItem>
                
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Status</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={statusFilter.includes("open")}
                  onCheckedChange={(checked) =>
                    setStatusFilter(prev =>
                      checked ? [...prev, "open"] : prev.filter(s => s !== "open")
                    )
                  }
                >
                  Open
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={statusFilter.includes("in_progress")}
                  onCheckedChange={(checked) =>
                    setStatusFilter(prev =>
                      checked ? [...prev, "in_progress"] : prev.filter(s => s !== "in_progress")
                    )
                  }
                >
                  In Progress
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={statusFilter.includes("completed")}
                  onCheckedChange={(checked) =>
                    setStatusFilter(prev =>
                      checked ? [...prev, "completed"] : prev.filter(s => s !== "completed")
                    )
                  }
                >
                  Completed
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button size="sm" className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all font-medium whitespace-nowrap" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
              Create Alert
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-6">
          {[
            { 
              label: "Critical", 
              count: alertList.filter(a => a.severity === "critical" && a.status !== "completed").length, 
              color: "text-[#EF5350]", 
              bg: "bg-[#E53935]/10", 
              border: "border-[#E53935]/30" 
            },
            { 
              label: "High", 
              count: alertList.filter(a => a.severity === "high" && a.status !== "completed").length, 
              color: "text-[#FFA726]", 
              bg: "bg-[#FB8C00]/10", 
              border: "border-[#FB8C00]/30" 
            },
            { 
              label: "Open", 
              count: alertList.filter(a => a.status === "open").length, 
              color: "text-[#EF5350]", 
              bg: "bg-[#E53935]/10", 
              border: "border-[#E53935]/30" 
            },
            { 
              label: "In Progress", 
              count: alertList.filter(a => a.status === "in_progress").length, 
              color: "text-[#FFA726]", 
              bg: "bg-[#FB8C00]/10", 
              border: "border-[#FB8C00]/30" 
            },
          ].map((stat, idx) => (
            <div 
              key={stat.label} 
              className={`p-4 ${stat.bg} border ${stat.border} rounded-lg transition-all hover:scale-105 cursor-pointer animate-in fade-in slide-in-from-bottom-4`}
              style={{ 
                animationDelay: `${idx * 50}ms`, 
                animationFillMode: 'backwards',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
            >
              <div className="text-sm font-semibold text-muted-foreground tracking-wide uppercase">{stat.label}</div>
              <div className={`text-3xl tabular-nums ${stat.color} mt-1`}>{stat.count}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background via-background to-background-section/30">
        <div className="p-4 md:p-6">
          <div className="bg-glass border border-border/50 rounded-lg overflow-hidden" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
            <div className="overflow-x-auto">
              <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead className="w-32">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => toggleSort("severity")}
                      className="h-8 px-2 hover:bg-transparent"
                    >
                      Severity
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>Alert</TableHead>
                  <TableHead className="w-40">Owner</TableHead>
                  <TableHead className="w-32">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => toggleSort("due")}
                      className="h-8 px-2 hover:bg-transparent"
                    >
                      Due Date
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead className="w-32">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => toggleSort("status")}
                      className="h-8 px-2 hover:bg-transparent"
                    >
                      Status
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead className="w-32">SLA</TableHead>
                  <TableHead className="w-40">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedAlerts.map((alert, idx) => (
                  <TableRow 
                    key={alert.id} 
                    className="hover:bg-accent/50 transition-all border-border/30 animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'backwards' }}
                  >
                  <TableCell>{getSeverityBadge(alert.severity)}</TableCell>
                  <TableCell className="max-w-md">
                    <div className="text-sm">{alert.title}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {alert.owner === "Unassigned" ? (
                        <span className="text-muted-foreground">{alert.owner}</span>
                      ) : (
                        alert.owner
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{alert.due}</div>
                  </TableCell>
                  <TableCell>{getStatusBadge(alert.status)}</TableCell>
                  <TableCell>
                    <div
                      className={`text-xs ${
                        alert.sla.includes("remaining")
                          ? alert.sla.includes("4h")
                            ? "text-red-400"
                            : "text-amber-400"
                          : "text-muted-foreground"
                      }`}
                    >
                      {alert.sla}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                            <UserPlus className="h-3 w-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleAssign(alert.id, "You")}>Assign to me</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAssign(alert.id, "Sarah Chen")}>Sarah Chen</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAssign(alert.id, "Mike Johnson")}>Mike Johnson</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAssign(alert.id, "Lisa Wang")}>Lisa Wang</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      {alert.status !== "completed" && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleComplete(alert.id)}
                          className="hover:bg-emerald-500/10 hover:text-emerald-400"
                        >
                          <CheckCircle className="h-3 w-3" />
                        </Button>
                      )}
                      
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDismiss(alert.id)}
                        className="hover:bg-red-500/10 hover:text-red-400"
                      >
                        <X className="h-3 w-3" />
                      </Button>

                      {false && (
                        <Button variant="ghost" size="sm">
                          <CheckCircle className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
