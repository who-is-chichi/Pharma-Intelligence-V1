import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { Card } from "./ui/card";

interface KPIStripProps {
  className?: string;
}

export function KPIStrip({ className = "" }: KPIStripProps) {
  const kpis = [
    {
      label: "New Signals (7d)",
      value: "24",
      delta: "+12%",
      trend: "up" as const,
      color: "teal",
      sparklineData: [12, 15, 18, 16, 20, 22, 24],
    },
    {
      label: "High-Confidence Signals",
      value: "68%",
      delta: "+5pts",
      trend: "up" as const,
      color: "blue",
      sparklineData: [55, 58, 62, 60, 65, 67, 68],
    },
    {
      label: "Active Alerts",
      value: "7",
      delta: "−2",
      trend: "down" as const,
      color: "gray",
      sparklineData: [12, 11, 10, 9, 9, 8, 7],
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "teal":
        return {
          bg: "from-[#00BFA5]/10 to-[#00BFA5]/5",
          border: "border-[#00BFA5]/30",
          text: "text-[#00BFA5]",
          glow: "shadow-[0_0_24px_rgba(0,191,165,0.2)]",
        };
      case "blue":
        return {
          bg: "from-[#0072B1]/10 to-[#0072B1]/5",
          border: "border-[#0072B1]/30",
          text: "text-[#0072B1]",
          glow: "shadow-[0_0_24px_rgba(0,114,177,0.2)]",
        };
      default:
        return {
          bg: "from-slate-500/10 to-slate-500/5",
          border: "border-slate-500/30",
          text: "text-slate-400",
          glow: "shadow-[0_0_24px_rgba(148,163,184,0.2)]",
        };
    }
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 ${className}`}>
      {kpis.map((kpi, idx) => {
        const colors = getColorClasses(kpi.color);
        return (
          <Card
            key={idx}
            className={`relative overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-pointer border ${colors.border} bg-gradient-to-br ${colors.bg} hover:${colors.glow}`}
          >
            <div className="p-4 md:p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="text-xs md:text-sm text-muted-foreground mb-1.5 uppercase tracking-wide">
                    {kpi.label}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-2xl md:text-3xl tabular-nums ${colors.text}`}>
                      {kpi.value}
                    </span>
                    <div
                      className={`flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full ${
                        kpi.trend === "up"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {kpi.trend === "up" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span className="tabular-nums">{kpi.delta}</span>
                    </div>
                  </div>
                </div>
                <Activity className={`h-4 w-4 ${colors.text} opacity-60`} />
              </div>

              {/* Sparkline */}
              <div className="h-8 flex items-end gap-0.5">
                {kpi.sparklineData.map((value, i) => {
                  const maxValue = Math.max(...kpi.sparklineData);
                  const height = (value / maxValue) * 100;
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm transition-all duration-300 ${colors.bg.replace('/5', '/30').replace('/10', '/50')} hover:opacity-80`}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Decorative gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 hover:opacity-100 transition-opacity pointer-events-none`} />
          </Card>
        );
      })}
    </div>
  );
}
