import { useState, useEffect } from "react";
import { PageLoadingState } from "../PageLoadingState";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { ArrowUpRight, TrendingUp, TrendingDown } from "lucide-react";

// Mock sparkline data
const generateSparklineData = (trend: "up" | "down" | "flat") => {
  const base = 50;
  const variance = trend === "up" ? 15 : trend === "down" ? -15 : 5;
  return Array.from({ length: 7 }, (_, i) => ({
    value: base + (trend === "up" ? i * 3 : trend === "down" ? -i * 2 : Math.random() * 10 - 5) + Math.random() * variance,
  }));
};

const products = [
  {
    id: "1",
    name: "Drug A",
    therapeuticArea: "Oncology",
    brandColor: "#0072B1",
    latestSignal: "FDA grants Breakthrough Therapy designation for NSCLC indication",
    source: "FDA CDER",
    publishedTime: "2h ago",
    confidence: "high",
  },
  {
    id: "2",
    name: "Drug B",
    therapeuticArea: "Immunology",
    brandColor: "#00BFA5",
    latestSignal: "Phase III trial meets primary endpoint with 68% response rate",
    source: "ClinicalTrials.gov",
    publishedTime: "5h ago",
    confidence: "high",
  },
  {
    id: "3",
    name: "Drug C",
    therapeuticArea: "Cardiology",
    brandColor: "#FB8C00",
    latestSignal: "EMA accepts MAA for review; PDUFA date set for Q2 2026",
    source: "Reuters Health",
    publishedTime: "1d ago",
    confidence: "medium",
  },
  {
    id: "4",
    name: "Drug D",
    therapeuticArea: "Neurology",
    brandColor: "#8E24AA",
    latestSignal: "Competitor announces pricing strategy 15% below market average",
    source: "Press Release",
    publishedTime: "1d ago",
    confidence: "high",
  },
  {
    id: "5",
    name: "Drug E",
    therapeuticArea: "Oncology",
    brandColor: "#43A047",
    latestSignal: "Real-world evidence study shows sustained efficacy at 24 months",
    source: "Medical Journal",
    publishedTime: "2d ago",
    confidence: "medium",
  },
  {
    id: "6",
    name: "Drug F",
    therapeuticArea: "Rare Disease",
    brandColor: "#E53935",
    latestSignal: "Orphan drug designation granted by FDA for pediatric population",
    source: "FDA",
    publishedTime: "3d ago",
    confidence: "high",
  },
];

const sourceIcons: Record<string, string> = {
  "FDA CDER": "🏛️",
  "ClinicalTrials.gov": "🔬",
  "Reuters Health": "📰",
  "Press Release": "📢",
  "Medical Journal": "📚",
  "FDA": "🏛️",
};

export function DashboardExecutive() {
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
      {/* Header */}
      <div className="p-6 border-b border-border/50 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gradient">Portfolio Intelligence</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Executive overview across all products
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-medium border-[#0072B1]/30 bg-[#0072B1]/10 text-[#0072B1]">
              6 Active Products
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background via-background to-background-section/30">
        <div className="p-6 space-y-6">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* New Signals (7d) */}
            <Card 
              className="p-5 border border-border/50 transition-all hover:scale-105 cursor-pointer"
              style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-muted-foreground tracking-wide uppercase mb-2">
                    New Signals (7d)
                  </div>
                  <div className="flex items-baseline gap-2">
                    <div className="text-3xl font-semibold tabular-nums">247</div>
                    <Badge 
                      variant="outline" 
                      className="bg-[#43A047]/10 text-[#66BB6A] border-[#43A047]/30 font-medium"
                    >
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +18%
                    </Badge>
                  </div>
                </div>
                <div className="w-16 h-12">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={generateSparklineData("up")}>
                      <defs>
                        <linearGradient id="sparkline1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0072B1" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#0072B1" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#0072B1"
                        strokeWidth={2}
                        fill="url(#sparkline1)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Card>

            {/* High-Confidence Signals */}
            <Card 
              className="p-5 border border-border/50 transition-all hover:scale-105 cursor-pointer"
              style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-muted-foreground tracking-wide uppercase mb-2">
                    % High-Confidence
                  </div>
                  <div className="flex items-baseline gap-2">
                    <div className="text-3xl font-semibold tabular-nums">68%</div>
                  </div>
                  <div className="mt-3 w-full bg-muted/30 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] rounded-full transition-all duration-500"
                      style={{ width: '68%' }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Top Performing Product */}
            <Card 
              className="p-5 border border-border/50 transition-all hover:scale-105 cursor-pointer"
              style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-muted-foreground tracking-wide uppercase mb-2">
                    Top Performing Product
                  </div>
                  <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-semibold">Drug A</div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge 
                      variant="outline" 
                      className="font-medium border-[#0072B1]/30 bg-[#0072B1]/10 text-[#0072B1]"
                    >
                      Oncology
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className="bg-[#43A047]/10 text-[#66BB6A] border-[#43A047]/30 font-medium"
                    >
                      <TrendingUp className="h-3 w-3 mr-1" />
                      42 signals
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Portfolio Intelligence Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Product Intelligence</h3>
              <Button variant="outline" size="sm" className="font-medium hover:border-[#0072B1]/50">
                View All Products
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product, idx) => (
                <Card
                  key={product.id}
                  className="p-5 border border-border/50 transition-all hover:scale-105 hover:shadow-xl cursor-pointer group animate-in fade-in slide-in-from-bottom-4"
                  style={{
                    animationDelay: `${idx * 50}ms`,
                    animationFillMode: 'backwards',
                    boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  {/* Product Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: product.brandColor }}
                        />
                        <h4 className="font-semibold">{product.name}</h4>
                      </div>
                      <Badge 
                        variant="outline" 
                        className="text-xs font-medium"
                        style={{ 
                          borderColor: `${product.brandColor}30`,
                          backgroundColor: `${product.brandColor}10`,
                          color: product.brandColor
                        }}
                      >
                        {product.therapeuticArea}
                      </Badge>
                    </div>
                    <div
                      className="p-2 rounded-lg transition-all group-hover:scale-110"
                      style={{ backgroundColor: `${product.brandColor}20` }}
                    >
                      <ArrowUpRight className="h-4 w-4" style={{ color: product.brandColor }} />
                    </div>
                  </div>

                  {/* Latest Signal */}
                  <div className="mb-4">
                    <p className="text-sm leading-relaxed line-clamp-2">
                      {product.latestSignal}
                    </p>
                  </div>

                  {/* Meta Row */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{sourceIcons[product.source]}</span>
                      <span className="font-medium">{product.source}</span>
                    </div>
                    <span className="font-medium">{product.publishedTime}</span>
                  </div>

                  {/* CTA */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-4 font-medium hover:bg-[#0072B1]/10 hover:border-[#0072B1]/50 hover:text-[#0072B1] transition-all"
                  >
                    View Product Dashboard
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Loading Skeleton Variants - Hidden by default, for demonstration */}
          <div className="hidden">
            <div className="text-sm font-semibold text-muted-foreground mb-4">Loading States:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-5 border border-border/50">
                  <div className="space-y-3">
                    <div className="h-4 w-32 bg-muted/50 rounded animate-pulse" />
                    <div className="h-8 w-20 bg-muted/50 rounded animate-pulse" />
                    <div className="h-2 w-full bg-muted/50 rounded animate-pulse" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
