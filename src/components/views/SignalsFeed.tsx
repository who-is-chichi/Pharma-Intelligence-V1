import { useState, useMemo } from "react";
import { InsightCard } from "../InsightCard";
import { KPIStrip } from "../KPIStrip";
import { LoadingProgress } from "../LoadingProgress";
import { Button } from "../ui/button";
import { Filter, RefreshCw, X } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "../ui/drawer";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger 
} from "../ui/dropdown-menu";

const mockSignals = [
  {
    id: "1",
    title: "Competitor B announces accelerated Phase III enrollment",
    summary: "Enrollment completed 6 months ahead of schedule with N=847. FDA fast-track designation granted. Potential market entry Q2 2026.",
    impact: {
      metric: "Share",
      delta: "−3–5pts",
      impact: "$120–180M risk",
      trend: "down" as const,
      severity: "danger" as const,
    },
    confidence: 0.82,
    sources: [
      { domain: "clinicaltrials.gov", type: "document" as const },
      { domain: "Reuters", type: "article" as const },
    ],
    time: "12m ago",
  },
  {
    id: "2",
    title: "CMS draft coverage decision favors expanded indications",
    summary: "Proposed NCD includes 2L and 3L use for our TA. Public comment period closes Nov 15. Final decision expected Q1 2026.",
    impact: {
      metric: "Access",
      delta: "+12–18pts",
      impact: "$240–320M upside",
      trend: "up" as const,
      severity: "success" as const,
    },
    confidence: 0.71,
    sources: [
      { domain: "CMS.gov", type: "document" as const },
      { domain: "Fierce Pharma", type: "article" as const },
    ],
    time: "2h ago",
  },
  {
    id: "3",
    title: "KOL sentiment shift detected across oncology conferences",
    summary: "Analysis of 34 presentations at ESMO shows 28% increase in mentions of efficacy concerns for Drug A vs. safety profile emphasis.",
    impact: {
      metric: "Share",
      delta: "−1–2pts",
      impact: "$45–70M risk",
      trend: "down" as const,
      severity: "warn" as const,
    },
    confidence: 0.65,
    sources: [
      { domain: "ESMO 2025", type: "document" as const },
      { domain: "Medscape", type: "article" as const },
      { domain: "Twitter/X", type: "social" as const },
    ],
    time: "1d ago",
  },
  {
    id: "4",
    title: "Major payer (Anthem) adds prior auth requirement",
    summary: "Effective Jan 1, 2026 for all 1L indications. Step therapy mandates generic alternative trial. Appeal pathway requires biomarker test.",
    impact: {
      metric: "Access",
      delta: "−8–12pts",
      impact: "$95–140M risk",
      trend: "down" as const,
      severity: "danger" as const,
    },
    confidence: 0.88,
    sources: [
      { domain: "Anthem policy portal", type: "document" as const },
      { domain: "MM&M", type: "article" as const },
    ],
    time: "4h ago",
  },
  {
    id: "5",
    title: "Positive real-world evidence from EU registries published",
    summary: "N=2,340 patient cohort shows 18% better progression-free survival vs. standard of care. Data supports expanded label application.",
    impact: {
      metric: "Share",
      delta: "+2–4pts",
      impact: "$80–120M upside",
      trend: "up" as const,
      severity: "success" as const,
    },
    confidence: 0.76,
    sources: [
      { domain: "The Lancet", type: "article" as const },
      { domain: "EMA", type: "document" as const },
    ],
    time: "6h ago",
  },
];

export function SignalsFeed() {
  const [selectedSignal, setSelectedSignal] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filter states
  const [impactFilter, setImpactFilter] = useState<string[]>(["success", "warn", "danger"]);
  const [metricFilter, setMetricFilter] = useState<string[]>(["Share", "Access"]);
  const [timeRange, setTimeRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("time");

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  // Filter and sort signals
  const filteredSignals = useMemo(() => {
    let filtered = mockSignals.filter(signal => {
      // Impact filter
      if (!impactFilter.includes(signal.impact.severity)) return false;
      
      // Metric filter
      if (!metricFilter.includes(signal.impact.metric)) return false;
      
      // Time range filter
      if (timeRange !== "all") {
        const timeValue = signal.time;
        if (timeRange === "recent" && !timeValue.includes("h") && !timeValue.includes("m")) return false;
        if (timeRange === "today" && timeValue.includes("d")) return false;
      }
      
      return true;
    });

    // Sort signals
    if (sortBy === "impact") {
      filtered = [...filtered].sort((a, b) => b.confidence - a.confidence);
    } else if (sortBy === "confidence") {
      filtered = [...filtered].sort((a, b) => b.confidence - a.confidence);
    }

    return filtered;
  }, [impactFilter, metricFilter, timeRange, sortBy]);

  const activeFiltersCount = 
    (impactFilter.length < 3 ? 1 : 0) +
    (metricFilter.length < 2 ? 1 : 0) +
    (timeRange !== "all" ? 1 : 0) +
    (sortBy !== "time" ? 1 : 0);

  const clearFilters = () => {
    setImpactFilter(["success", "warn", "danger"]);
    setMetricFilter(["Share", "Access"]);
    setTimeRange("all");
    setSortBy("time");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Loading Progress */}
      <LoadingProgress isLoading={isLoading} />

      {/* KPI Strip - Top anchor */}
      <div className="p-4 md:p-6 border-b border-border/50 bg-background-elevated flex-shrink-0" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <KPIStrip />
      </div>

      {/* Toolbar */}
      <div className="p-4 md:p-6 border-b border-border/50 flex flex-col lg:flex-row lg:items-center justify-between gap-3 flex-shrink-0 bg-background/50 backdrop-blur-sm">
        <div>
          <h2 className="text-xl font-semibold text-gradient">Signals Feed</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Market intelligence and competitive signals
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          {activeFiltersCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground text-xs sm:text-sm px-2 sm:px-3"
            >
              <X className="h-3 w-3 mr-1" />
              Clear ({activeFiltersCount})
            </Button>
          )}
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="transition-all hover:shadow-md hover:border-[#0072B1]/50 text-xs sm:text-sm px-2 sm:px-3 font-medium">
                <Filter className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-2" />
                <span className="hidden sm:inline">Filter</span> {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Impact Level</DropdownMenuLabel>
              <DropdownMenuCheckboxItem
                checked={impactFilter.includes("success")}
                onCheckedChange={(checked) =>
                  setImpactFilter(prev =>
                    checked ? [...prev, "success"] : prev.filter(i => i !== "success")
                  )
                }
              >
                <span className="text-emerald-400">● Success</span>
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={impactFilter.includes("warn")}
                onCheckedChange={(checked) =>
                  setImpactFilter(prev =>
                    checked ? [...prev, "warn"] : prev.filter(i => i !== "warn")
                  )
                }
              >
                <span className="text-amber-400">● Warning</span>
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={impactFilter.includes("danger")}
                onCheckedChange={(checked) =>
                  setImpactFilter(prev =>
                    checked ? [...prev, "danger"] : prev.filter(i => i !== "danger")
                  )
                }
              >
                <span className="text-red-400">● Danger</span>
              </DropdownMenuCheckboxItem>
              
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Metric Type</DropdownMenuLabel>
              <DropdownMenuCheckboxItem
                checked={metricFilter.includes("Share")}
                onCheckedChange={(checked) =>
                  setMetricFilter(prev =>
                    checked ? [...prev, "Share"] : prev.filter(m => m !== "Share")
                  )
                }
              >
                Market Share
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={metricFilter.includes("Access")}
                onCheckedChange={(checked) =>
                  setMetricFilter(prev =>
                    checked ? [...prev, "Access"] : prev.filter(m => m !== "Access")
                  )
                }
              >
                Market Access
              </DropdownMenuCheckboxItem>
              
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Time Range</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={timeRange} onValueChange={setTimeRange}>
                <DropdownMenuRadioItem value="all">All time</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="recent">Last 24 hours</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="today">Last hour</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Sort By</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                <DropdownMenuRadioItem value="time">Most Recent</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="confidence">Confidence</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="impact">Impact</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
            className="transition-all hover:shadow-md hover:border-[#0072B1]/50 text-xs sm:text-sm px-2 sm:px-3 font-medium"
          >
            <RefreshCw className={`h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-2 ${isLoading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        </div>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background via-background to-background-section/30">
        <div className="p-4 md:p-6 space-y-4 max-w-5xl">
          {filteredSignals.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No signals match your filters</p>
              <Button variant="link" onClick={clearFilters} className="mt-2">
                Clear all filters
              </Button>
            </div>
          ) : (
            <>
              <div className="text-xs text-muted-foreground mb-4">
                Showing {filteredSignals.length} of {mockSignals.length} signals
              </div>
              {filteredSignals.map((signal, idx) => (
                <div 
                  key={signal.id}
                  className="animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'backwards' }}
                >
                  <InsightCard
                    {...signal}
                    onClick={() => setSelectedSignal(signal.id)}
                  />
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Drawer with glass morphism */}
      <Drawer open={!!selectedSignal} onOpenChange={() => setSelectedSignal(null)}>
        <DrawerContent className="h-[85vh] bg-glass border-t border-border/50">
          <div className="mx-auto w-full max-w-3xl">
            <DrawerHeader className="border-b border-border/50">
              <DrawerTitle className="text-gradient text-xl">Signal Details & Timeline</DrawerTitle>
              <DrawerDescription className="text-sm">
                Complete cluster analysis and recommended actions
              </DrawerDescription>
            </DrawerHeader>
            
            <ScrollArea className="h-[calc(85vh-120px)] px-6">
              <div className="space-y-6 pb-6">
                {/* Timeline */}
                <div>
                  <h3 className="mb-4">Event Timeline</h3>
                  <div className="space-y-4">
                    {[
                      { date: "Oct 24, 2025", event: "Initial signal detected", badge: "System" },
                      { date: "Oct 23, 2025", event: "FDA filing submitted", badge: "Public" },
                      { date: "Oct 20, 2025", event: "Phase III data released", badge: "Public" },
                      { date: "Sep 15, 2025", event: "Trial enrollment completed", badge: "Public" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="text-sm text-muted-foreground w-32">{item.date}</div>
                        <div className="flex-1 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-sm">{item.event}</span>
                          <Badge variant="secondary" className="text-xs">{item.badge}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Assumptions */}
                <div>
                  <h3 className="mb-3">Key Assumptions</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• FDA approval probability: 75% based on endpoint achievement</li>
                    <li>• Market entry: Q2 2026 (6-month approval timeline)</li>
                    <li>• Pricing: Expected premium vs. SOC ($12K/month)</li>
                    <li>• Share impact: 3–5pts erosion in overlapping patient segment</li>
                  </ul>
                </div>

                <Separator />

                {/* Recommended Actions */}
                <div>
                  <h3 className="mb-3">Recommended Actions</h3>
                  <div className="space-y-3">
                    {[
                      { action: "Initiate scenario planning for accelerated launch", owner: "Strategy", due: "1 week" },
                      { action: "Update competitive positioning materials", owner: "Marketing", due: "2 weeks" },
                      { action: "Engage payers on differentiation messaging", owner: "Market Access", due: "1 month" },
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="text-sm">{item.action}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Owner: {item.owner} • Due: {item.due}
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Assign
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Citations */}
                <div>
                  <h3 className="mb-3">Source Citations</h3>
                  <div className="space-y-2">
                    {[
                      { title: "Clinical Trial NCT04567890", url: "clinicaltrials.gov" },
                      { title: "Reuters: Competitor B accelerates timeline", url: "reuters.com" },
                      { title: "FDA Fast Track Designation Notice", url: "fda.gov" },
                    ].map((citation, idx) => (
                      <div key={idx} className="p-2 bg-muted/30 rounded text-sm hover:bg-muted/50 cursor-pointer">
                        <div>{citation.title}</div>
                        <div className="text-xs text-muted-foreground">{citation.url}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
