import { useState, useEffect } from "react";
import { PageLoadingState } from "../PageLoadingState";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { KPITile } from "../KPITile";
import { Pin, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChartBlock } from "../ChartBlock";

const pipelineData = [
  { drug: "Drug A (Ours)", phase1: 2, phase2: 3, phase3: 2, filed: 1 },
  { drug: "Competitor B", phase1: 4, phase2: 2, phase3: 3, filed: 2 },
  { drug: "Competitor C", phase1: 1, phase2: 4, phase3: 1, filed: 0 },
  { drug: "Competitor D", phase1: 3, phase2: 1, phase3: 2, filed: 1 },
];

const accessData = [
  { brand: "Drug A (Ours)", commercial: 82, medicare: 76, medicaid: 88 },
  { brand: "Competitor B", commercial: 78, medicare: 72, medicaid: 85 },
  { brand: "Competitor C", commercial: 85, medicare: 80, medicaid: 90 },
  { brand: "Competitor D", commercial: 74, medicare: 68, medicaid: 82 },
];

const shareOfVoiceMetrics = [
  { metric: "HCP Interactions", ours: 1240, compB: 1580, compC: 890, compD: 1120 },
  { metric: "Congress Mentions", ours: 34, compB: 42, compC: 28, compD: 31 },
  { metric: "Digital Impressions (M)", ours: 4.2, compB: 5.8, compC: 3.1, compD: 4.5 },
  { metric: "Rep Calls", ours: 8450, compB: 9200, compC: 6800, compD: 7900 },
];

export function Benchmarks() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PageLoadingState variant="mixed" />;
  }

  return (
    <div className="flex flex-col h-full">
      {/* Summary KPIs */}
      <div className="p-4 md:p-6 border-b border-border/50 bg-background-elevated flex-shrink-0" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <KPITile 
            title="Market Share Rank"
            value="#2"
            trend="neutral"
            trendValue="vs. Q3"
          />
          <KPITile 
            title="Pipeline Assets"
            value="8"
            trend="up"
            trendValue="+2"
          />
          <KPITile 
            title="Payer Access"
            value="82%"
            trend="up"
            trendValue="+4pts"
          />
        </div>
      </div>

      <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background/50 backdrop-blur-sm">
        <h2 className="text-xl font-semibold text-gradient">Competitive Benchmarks</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Track your position vs. competitors across key dimensions
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gradient-to-b from-background via-background to-background-section/30">
        <Tabs defaultValue="pipeline" className="h-full flex flex-col">
          <TabsList className="bg-card/50 backdrop-blur-sm border border-border/50 grid grid-cols-2 md:grid-cols-4 h-auto shadow-md">
            <TabsTrigger value="pipeline" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white data-[state=active]:shadow-lg text-xs md:text-sm px-2 py-2 font-medium">Pipeline</TabsTrigger>
            <TabsTrigger value="access" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white data-[state=active]:shadow-lg text-xs md:text-sm px-2 py-2 font-medium">Access</TabsTrigger>
            <TabsTrigger value="sov" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white data-[state=active]:shadow-lg text-xs md:text-sm px-2 py-2 font-medium">Voice</TabsTrigger>
            <TabsTrigger value="promo" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white data-[state=active]:shadow-lg text-xs md:text-sm px-2 py-2 font-medium">Promo</TabsTrigger>
          </TabsList>

          <div className="flex-1 mt-3 sm:mt-4 md:mt-6">
            {/* Pipeline Tab */}
            <TabsContent value="pipeline" className="space-y-4 sm:space-y-6 mt-0">
              <ChartBlock
                title="Pipeline Depth by Phase"
                helpText="Number of active programs by development phase across competitors"
              >
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={pipelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272d" opacity={0.3} />
                    <XAxis dataKey="drug" stroke="#94969c" style={{ fontSize: '10px' }} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#94969c" style={{ fontSize: '10px' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(20, 20, 25, 0.95)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        borderRadius: "8px",
                        boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.4)",
                        padding: "12px",
                      }}
                      labelStyle={{ color: "#f5f5f7", marginBottom: "8px" }}
                    />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Bar dataKey="phase1" fill="#3b82f6" name="Phase I" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="phase2" fill="#10b981" name="Phase II" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="phase3" fill="#f59e0b" name="Phase III" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="filed" fill="#8b5cf6" name="Filed" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartBlock>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { title: "Total Pipeline Assets", value: "8", change: "+1 YoY", trend: "up" },
                  { title: "Phase III Success Rate", value: "67%", change: "+5% vs industry", trend: "up" },
                  { title: "Avg. Development Time", value: "6.2y", change: "-0.3y vs 2024", trend: "up" },
                  { title: "FDA Breakthrough Designations", value: "2", change: "Same as Comp B", trend: "neutral" },
                ].map((item, idx) => (
                  <Card 
                    key={item.title} 
                    className="p-3 sm:p-4 md:p-5 card-elevated animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'backwards' }}
                  >
                    <div className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 tracking-wide uppercase truncate">{item.title}</div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
                      <div className="text-2xl sm:text-3xl tabular-nums">{item.value}</div>
                      <div
                        className={`flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full w-fit ${
                          item.trend === "up" 
                            ? "text-emerald-400 bg-emerald-500/10" 
                            : "text-muted-foreground bg-muted/50"
                        }`}
                      >
                        {item.trend === "up" && <TrendingUp className="h-3 w-3" />}
                        <span className="tabular-nums text-xs">{item.change}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Access Tab */}
            <TabsContent value="access" className="space-y-4 sm:space-y-6 mt-0">
              <ChartBlock
                title="Payer Coverage by Channel"
                helpText="Percentage of covered lives with access across payer types"
              >
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={accessData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272d" opacity={0.3} />
                    <XAxis dataKey="brand" stroke="#94969c" style={{ fontSize: '10px' }} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#94969c" domain={[0, 100]} style={{ fontSize: '10px' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(20, 20, 25, 0.95)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        borderRadius: "8px",
                        boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.4)",
                        padding: "12px",
                      }}
                      labelStyle={{ color: "#f5f5f7", marginBottom: "8px" }}
                    />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Bar dataKey="commercial" fill="#3b82f6" name="Commercial" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="medicare" fill="#10b981" name="Medicare" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="medicaid" fill="#f59e0b" name="Medicaid" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartBlock>

              <Card className="p-5 card-elevated">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/50">
                  <h3>Access Comparison</h3>
                  <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-all">
                    <Pin className="h-3 w-3 mr-1" />
                    Pin to Home
                  </Button>
                </div>
                <div className="space-y-3">
                  {[
                    { metric: "Overall Coverage", ours: "82%", best: "85% (Comp C)", gap: "-3pts" },
                    { metric: "Unrestricted Access", ours: "64%", best: "68% (Comp C)", gap: "-4pts" },
                    { metric: "Step Therapy Required", ours: "28%", best: "22% (Comp B)", gap: "+6pts" },
                    { metric: "Prior Auth Required", ours: "42%", best: "35% (Comp B)", gap: "+7pts" },
                  ].map((row) => (
                    <div key={row.metric} className="flex items-center justify-between text-sm">
                      <div className="flex-1">{row.metric}</div>
                      <div className="w-20 text-right">{row.ours}</div>
                      <div className="w-32 text-right text-muted-foreground text-xs">{row.best}</div>
                      <Badge variant={row.gap.startsWith("+") ? "destructive" : "secondary"} className="w-16 justify-center">
                        {row.gap}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Share of Voice Tab */}
            <TabsContent value="sov" className="space-y-6 mt-0">
              <Card className="p-5 card-elevated">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/50">
                  <h3>Promotional Activity Comparison</h3>
                  <div className="text-xs text-muted-foreground">Last 90 days</div>
                </div>
                <div className="space-y-4">
                  {shareOfVoiceMetrics.map((row) => (
                    <div key={row.metric}>
                      <div className="text-sm mb-2">{row.metric}</div>
                      <div className="grid grid-cols-4 gap-3">
                        {[
                          { label: "Ours", value: row.ours, isUs: true },
                          { label: "Comp B", value: row.compB, isUs: false },
                          { label: "Comp C", value: row.compC, isUs: false },
                          { label: "Comp D", value: row.compD, isUs: false },
                        ].map((item) => {
                          const max = Math.max(row.ours, row.compB, row.compC, row.compD);
                          const percentage = (item.value / max) * 100;
                          return (
                            <div key={item.label}>
                              <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-muted-foreground">{item.label}</span>
                                <span>{item.value.toLocaleString()}</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${item.isUs ? "bg-primary" : "bg-muted-foreground/50"}`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { title: "SOV Index", value: "0.87", desc: "vs. Comp B (1.0)" },
                  { title: "Digital Reach", value: "#2", desc: "of 4 competitors" },
                  { title: "Congress Presence", value: "81%", desc: "of major events" },
                ].map((item, idx) => (
                  <Card 
                    key={item.title} 
                    className="p-5 card-elevated animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'backwards' }}
                  >
                    <div className="text-sm text-muted-foreground mb-3 tracking-wide uppercase">{item.title}</div>
                    <div className="text-3xl mb-2 tabular-nums">{item.value}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Promo Proxies Tab */}
            <TabsContent value="promo" className="space-y-6 mt-0">
              <Card className="p-5 card-elevated">
                <h3 className="mb-4 pb-3 border-b border-border/50">Estimated Promotional Spend</h3>
                <div className="space-y-4">
                  {[
                    { brand: "Drug A (Ours)", dtc: "$24M", prof: "$18M", digital: "$8M", total: "$50M" },
                    { brand: "Competitor B", dtc: "$32M", prof: "$22M", digital: "$12M", total: "$66M" },
                    { brand: "Competitor C", dtc: "$18M", prof: "$14M", digital: "$6M", total: "$38M" },
                    { brand: "Competitor D", dtc: "$28M", prof: "$20M", digital: "$10M", total: "$58M" },
                  ].map((row) => (
                    <div key={row.brand} className="pb-3 border-b border-border last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm">{row.brand}</div>
                        <div className="text-sm">{row.total}</div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div>
                          <div className="text-muted-foreground">DTC</div>
                          <div>{row.dtc}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Professional</div>
                          <div>{row.prof}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Digital</div>
                          <div>{row.digital}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30 card-elevated">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20">
                    <span className="text-base">⚠️</span>
                  </div>
                  <div className="text-sm text-amber-400">Data Quality Note</div>
                </div>
                <div className="text-xs text-muted-foreground leading-relaxed">
                  Promotional spend estimates are based on third-party data sources and may not reflect actual expenditures. Use for directional comparison only.
                </div>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
