import { useState, useEffect } from "react";
import { InsightCard } from "../InsightCard";
import { KPIStrip } from "../KPIStrip";
import { LoadingProgress } from "../LoadingProgress";
import { Button } from "../ui/button";
import { Filter, RefreshCw, X, AlertCircle, FolderPlus, Check, Loader2 } from "lucide-react";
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
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import { useSignals } from "../../hooks/useSignals";
import { useDossiers } from "../../hooks/useDossiers";
import { api } from "../../lib/api/client";

export function SignalsFeed() {
  const [selectedSignal, setSelectedSignal] = useState<string | null>(null);

  // Filter states
  const [impactFilter, setImpactFilter] = useState<string[]>(["success", "warn", "danger"]);
  const [metricFilter, setMetricFilter] = useState<string[]>(["Share", "Access"]);
  const [sortBy, setSortBy] = useState<"time" | "confidence">("time");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const { signals, isLoading, error, total, refetch } = useSignals({
    severity: impactFilter.length < 3 ? impactFilter : undefined,
    metric: metricFilter.length < 2 ? metricFilter : undefined,
    sort: sortBy,
    page,
    pageSize: PAGE_SIZE,
  });

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [impactFilter.join(","), metricFilter.join(","), sortBy]);

  const { dossiers } = useDossiers();
  const [addingToDossier, setAddingToDossier] = useState<string | null>(null); // dossier id being added to
  const [addedDossiers, setAddedDossiers] = useState<Set<string>>(new Set()); // tracks successful adds for current open signal

  const activeFiltersCount =
    (impactFilter.length < 3 ? 1 : 0) +
    (metricFilter.length < 2 ? 1 : 0) +
    (sortBy !== "time" ? 1 : 0);

  const clearFilters = () => {
    setImpactFilter(["success", "warn", "danger"]);
    setMetricFilter(["Share", "Access"]);
    setSortBy("time");
    setPage(1);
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
              <DropdownMenuLabel>Sort By</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={sortBy} onValueChange={(v) => setSortBy(v as "time" | "confidence")}>
                <DropdownMenuRadioItem value="time">Most Recent</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="confidence">Confidence</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="outline"
            size="sm"
            onClick={refetch}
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
          {error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-3" />
              <p className="text-muted-foreground">{error}</p>
              <Button variant="link" onClick={refetch} className="mt-2">
                Try again
              </Button>
            </div>
          ) : signals.length === 0 && !isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No signals match your filters</p>
              <Button variant="link" onClick={clearFilters} className="mt-2">
                Clear all filters
              </Button>
            </div>
          ) : (
            <>
              {!isLoading && (
                <div className="text-xs text-muted-foreground mb-4">
                  Showing {signals.length} of {total} signals
                </div>
              )}
              {signals.map((signal, idx) => (
                <div
                  key={signal.id}
                  className="animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'backwards' }}
                >
                  <InsightCard
                    id={signal.id}
                    title={signal.title}
                    summary={signal.summary}
                    impact={signal.impact}
                    confidence={signal.confidence}
                    sources={signal.sources}
                    time={signal.time}
                    onClick={() => setSelectedSignal(signal.id)}
                  />
                </div>
              ))}
              {signals.length < total && !isLoading && (
                <div className="flex justify-center pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p + 1)}
                    className="hover:border-[#0072B1]/50"
                  >
                    Load more
                  </Button>
                </div>
              )}
              {isLoading && page > 1 && (
                <div className="flex justify-center pt-2">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Drawer with glass morphism */}
      <Drawer open={!!selectedSignal} onOpenChange={(open) => { if (!open) { setSelectedSignal(null); setAddedDossiers(new Set()); } }}>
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
                {/* Signal detail from selected */}
                {selectedSignal && (() => {
                  const signal = signals.find(s => s.id === selectedSignal);
                  return signal ? (
                    <div className="pt-4">
                      <h3 className="text-base font-medium mb-2">{signal.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{signal.summary}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {signal.sources.map((src, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {src.domain}
                          </Badge>
                        ))}
                      </div>
                      {/* Add to Dossier */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="hover:border-[#0072B1]/50">
                            <FolderPlus className="h-4 w-4 mr-2" />
                            Add to Dossier
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-56">
                          {dossiers.length === 0 ? (
                            <DropdownMenuItem disabled className="text-muted-foreground text-xs">
                              No dossiers yet — create one first
                            </DropdownMenuItem>
                          ) : (
                            dossiers.map((d) => (
                              <DropdownMenuItem
                                key={d.id}
                                disabled={addingToDossier === d.id || addedDossiers.has(d.id)}
                                onSelect={async (e) => {
                                  e.preventDefault();
                                  setAddingToDossier(d.id);
                                  try {
                                    await api.post(`/dossiers/${d.id}/signals`, { signalId: selectedSignal });
                                    setAddedDossiers((prev) => new Set(prev).add(d.id));
                                  } finally {
                                    setAddingToDossier(null);
                                  }
                                }}
                              >
                                <div className="flex items-center justify-between w-full gap-2">
                                  <span className="truncate">{d.name}</span>
                                  {addingToDossier === d.id && <Loader2 className="h-3 w-3 animate-spin flex-shrink-0" />}
                                  {addedDossiers.has(d.id) && <Check className="h-3 w-3 text-emerald-400 flex-shrink-0" />}
                                </div>
                              </DropdownMenuItem>
                            ))
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ) : null;
                })()}

                <Separator />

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
