import { useState, useEffect } from "react";
import { PageLoadingState } from "../PageLoadingState";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { KPITile } from "../KPITile";
import { ChartBlock } from "../ChartBlock";
import { Download, Save, RotateCcw, ChevronDown } from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ScrollArea } from "../ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const shareData = [
  { month: "Jan", baseline: 24, scenario: 24 },
  { month: "Feb", baseline: 24, scenario: 23.5 },
  { month: "Mar", baseline: 23.8, scenario: 22.8 },
  { month: "Apr", baseline: 23.5, scenario: 21.5 },
  { month: "May", baseline: 23.2, scenario: 20.2 },
  { month: "Jun", baseline: 22.8, scenario: 19.5 },
  { month: "Jul", baseline: 22.5, scenario: 19.0 },
  { month: "Aug", baseline: 22.2, scenario: 18.8 },
  { month: "Sep", baseline: 22.0, scenario: 18.5 },
  { month: "Oct", baseline: 21.8, scenario: 18.2 },
  { month: "Nov", baseline: 21.5, scenario: 18.0 },
  { month: "Dec", baseline: 21.2, scenario: 17.8 },
];

const heatmapData = [
  { payer: "UHC", q1: 85, q2: 82, q3: 78, q4: 75 },
  { payer: "Anthem", q1: 88, q2: 85, q3: 80, q4: 72 },
  { payer: "Aetna", q1: 90, q2: 90, q3: 88, q4: 86 },
  { payer: "Cigna", q1: 82, q2: 80, q3: 76, q4: 70 },
  { payer: "Humana", q1: 86, q2: 84, q3: 82, q4: 78 },
];

export function ScenarioLab() {
  const [isLoading, setIsLoading] = useState(true);
  const [priceChange, setPriceChange] = useState([0]);
  const [launchDelay, setLaunchDelay] = useState([0]);
  const [labelExpansion, setLabelExpansion] = useState(false);
  const [coverageChange, setCoverageChange] = useState([0]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PageLoadingState variant="chart" />;
  }

  // Calculate KPIs based on scenario inputs
  const baselineRevenue = 1240; // $M
  const baselineShare = 21.2; // %
  const baselineAccess = 82; // %
  
  const revenueImpact = 
    (priceChange[0] * 8) + // Price changes impact revenue significantly
    (launchDelay[0] * -15) + // Launch delays reduce revenue
    (labelExpansion ? 120 : 0) + // Label expansion adds revenue
    (coverageChange[0] * 6); // Coverage changes impact revenue
  
  const scenarioRevenue = baselineRevenue + revenueImpact;
  const revenueTrend = revenueImpact > 0 ? "up" as const : revenueImpact < 0 ? "down" as const : "neutral" as const;
  
  const shareImpact = 
    (priceChange[0] * -0.3) + // Price increases reduce share
    (launchDelay[0] * -0.5) + // Launch delays reduce share
    (labelExpansion ? 2.5 : 0) + // Label expansion increases share
    (coverageChange[0] * 0.4); // Coverage improvements increase share
  
  const scenarioShare = Math.max(0, Math.min(100, baselineShare + shareImpact));
  const shareTrend = shareImpact > 0 ? "up" as const : shareImpact < 0 ? "down" as const : "neutral" as const;
  
  const accessImpact = 
    (priceChange[0] * -0.8) + // Price increases reduce access
    (launchDelay[0] * -1.2) + // Launch delays reduce access
    (labelExpansion ? 4 : 0) + // Label expansion improves access
    (coverageChange[0] * 1.5); // Coverage changes impact access directly
  
  const scenarioAccess = Math.max(0, Math.min(100, baselineAccess + accessImpact));
  const accessTrend = accessImpact > 0 ? "up" as const : accessImpact < 0 ? "down" as const : "neutral" as const;

  const handleReset = () => {
    setPriceChange([0]);
    setLaunchDelay([0]);
    setLabelExpansion(false);
    setCoverageChange([0]);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full">
      {/* Controls */}
      <div className="lg:w-80 border-b lg:border-b-0 lg:border-r border-border/50 bg-background-section/30 overflow-y-auto">
        <div className="p-4 md:p-6 space-y-6">
            <div className="pb-4 border-b border-border/50">
              <h2 className="text-xl font-semibold text-gradient">Scenario Controls</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Adjust parameters to model impact
              </p>
            </div>

            {/* Save/Load */}
            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="flex-1 font-medium hover:border-[#0072B1]/50">
                    <Save className="h-3.5 w-3.5 mr-2" />
                    Save
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-glass">
                  <DropdownMenuItem className="font-medium">Save as new scenario</DropdownMenuItem>
                  <DropdownMenuItem className="font-medium">Overwrite current</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="flex-1 font-medium hover:border-[#0072B1]/50">
                    Load
                    <ChevronDown className="h-3.5 w-3.5 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-glass">
                  <DropdownMenuItem className="font-medium">Baseline 2026</DropdownMenuItem>
                  <DropdownMenuItem className="font-medium">Competitor Launch</DropdownMenuItem>
                  <DropdownMenuItem className="font-medium">Pricing Pressure</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Card className="p-5 space-y-5 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              {/* Price Change */}
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-semibold">Price Change</Label>
                  <div className="text-sm text-muted-foreground tabular-nums font-medium mt-1">
                    Current: <span className={priceChange[0] > 0 ? "text-[#66BB6A]" : priceChange[0] < 0 ? "text-[#EF5350]" : ""}>{priceChange[0] > 0 ? "+" : ""}{priceChange[0]}%</span>
                  </div>
                </div>
                <Slider
                  value={priceChange}
                  onValueChange={setPriceChange}
                  min={-20}
                  max={20}
                  step={1}
                  className="cursor-pointer"
                />
              </div>

              {/* Launch Delay */}
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-semibold">Competitor Launch Shift</Label>
                  <div className="text-sm text-muted-foreground font-medium mt-1">
                    {launchDelay[0] === 0
                      ? "On schedule"
                      : `${launchDelay[0] > 0 ? "+" : ""}${launchDelay[0]} months`}
                  </div>
                </div>
                <Slider
                  value={launchDelay}
                  onValueChange={setLaunchDelay}
                  min={-6}
                  max={6}
                  step={1}
                />
              </div>

              {/* Label Expansion */}
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold">Label Expansion</Label>
                  <div className="text-sm text-muted-foreground font-medium mt-0.5">
                    Include 2L indication
                  </div>
                </div>
                <Switch checked={labelExpansion} onCheckedChange={setLabelExpansion} />
              </div>

              {/* Coverage Tier */}
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-semibold">Coverage Tier Change</Label>
                  <div className="text-sm text-muted-foreground font-medium mt-1">
                    Tier {2 + coverageChange[0]}
                  </div>
                </div>
                <Slider
                  value={coverageChange}
                  onValueChange={setCoverageChange}
                  min={-1}
                  max={2}
                  step={1}
                />
              </div>
            </Card>

            <Button variant="outline" className="w-full transition-all hover:shadow-md hover:border-[#0072B1]/50 font-medium" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Baseline
            </Button>

            {/* Assumptions */}
            <Card className="p-5 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              <div className="text-sm font-semibold mb-3 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-[#0072B1]" />
                <span>Key Assumptions</span>
              </div>
              <div className="space-y-2.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50 flex-shrink-0" />
                  <span>Market growth: <span className="text-foreground tabular-nums font-medium">5% CAGR</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50 flex-shrink-0" />
                  <span>Price elasticity: <span className="text-foreground tabular-nums font-medium">-0.8</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50 flex-shrink-0" />
                  <span>Patient flow: <span className="text-foreground font-medium">stable</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50 flex-shrink-0" />
                  <span>Competitive response: <span className="text-foreground font-medium">moderate</span></span>
                </div>
              </div>
            </Card>
          </div>
        </div>

      {/* Results */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-gradient">Scenario Results</h2>
              <p className="text-sm text-muted-foreground mt-1">
                12-month impact projection
              </p>
            </div>
            <Button size="sm" className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all w-full sm:w-auto font-medium" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
              <Download className="h-4 w-4 mr-2" />
              Export to PPT
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background via-background to-background-section/30">
          <div className="p-4 md:p-6 space-y-6">
            {/* KPI Tiles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <KPITile
                title="Market Share Δ"
                value={`${shareImpact >= 0 ? '+' : ''}${shareImpact.toFixed(1)}pts`}
                range={`${(shareImpact - 0.6).toFixed(1)} to ${(shareImpact + 0.8).toFixed(1)}pts`}
                trend={shareTrend}
                trendValue={`${((shareImpact / baselineShare) * 100).toFixed(0)}% vs baseline`}
              />
              <KPITile
                title="Revenue Impact"
                value={`${revenueImpact >= 0 ? '+' : ''}$${Math.abs(revenueImpact).toFixed(0)}M`}
                range={`${(revenueImpact - 20).toFixed(0)} to ${(revenueImpact + 25).toFixed(0)}M`}
                trend={revenueTrend}
                trendValue="Annual run-rate"
              />
              <KPITile
                title="Access Coverage"
                value={`${scenarioAccess.toFixed(0)}%`}
                range={`${(scenarioAccess - 4).toFixed(0)}% to ${(scenarioAccess + 4).toFixed(0)}%`}
                trend={accessTrend}
                trendValue={`${accessImpact >= 0 ? '+' : ''}${accessImpact.toFixed(0)}pts vs current`}
              />
            </div>

            {/* Share Over Time */}
            <ChartBlock
              title="Market Share Trajectory"
              helpText="Projected market share over 12 months comparing baseline vs. scenario. Confidence bands show ±1 SD."
            >
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={shareData}>
                  <defs>
                    <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94969c" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#94969c" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorScenario" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272d" opacity={0.3} />
                  <XAxis dataKey="month" stroke="#94969c" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#94969c" domain={[15, 26]} style={{ fontSize: '12px' }} />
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
                  <Area
                    type="monotone"
                    dataKey="baseline"
                    stroke="#94969c"
                    fill="url(#colorBaseline)"
                    name="Baseline"
                  />
                  <Area
                    type="monotone"
                    dataKey="scenario"
                    stroke="#3b82f6"
                    fill="url(#colorScenario)"
                    name="Scenario"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartBlock>

            {/* Access Heatmap */}
            <ChartBlock
              title="Payer Access by Quarter"
              helpText="Coverage percentage by major payer over time. Red indicates declining access."
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-3">Payer</th>
                      <th className="text-center py-2 px-3">Q1</th>
                      <th className="text-center py-2 px-3">Q2</th>
                      <th className="text-center py-2 px-3">Q3</th>
                      <th className="text-center py-2 px-3">Q4</th>
                    </tr>
                  </thead>
                  <tbody>
                    {heatmapData.map((row) => (
                      <tr key={row.payer} className="border-b border-border/50">
                        <td className="py-2 px-3">{row.payer}</td>
                        {["q1", "q2", "q3", "q4"].map((quarter) => {
                          const value = row[quarter as keyof typeof row] as number;
                          const color =
                            value >= 85
                              ? "bg-emerald-500/20 text-emerald-400"
                              : value >= 75
                              ? "bg-amber-500/20 text-amber-400"
                              : "bg-red-500/20 text-red-400";
                          return (
                            <td key={quarter} className="text-center py-2 px-3">
                              <span className={`inline-block px-2 py-1 rounded ${color}`}>
                                {value}%
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ChartBlock>
          </div>
        </div>
      </div>
    </div>
  );
}
