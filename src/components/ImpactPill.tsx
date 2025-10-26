import { TrendingDown, TrendingUp, ArrowDown, ArrowUp } from "lucide-react";

interface ImpactPillProps {
  metric: string;
  delta: string;
  impact: string;
  trend: "up" | "down";
  severity?: "success" | "warn" | "danger" | "neutral";
}

export function ImpactPill({ metric, delta, impact, trend, severity = "neutral" }: ImpactPillProps) {
  const severityColors = {
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]",
    warn: "bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]",
    danger: "bg-red-500/10 text-red-400 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)]",
    neutral: "bg-blue-500/10 text-blue-400 border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]",
  };

  const iconBgColors = {
    success: "bg-emerald-500/20",
    warn: "bg-amber-500/20",
    danger: "bg-red-500/20",
    neutral: "bg-blue-500/20",
  };

  const TrendIcon = trend === "up" ? ArrowUp : ArrowDown;

  return (
    <div className={`inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border backdrop-blur-sm ${severityColors[severity]} transition-all hover:scale-105`}>
      <div className={`p-0.5 sm:p-1 rounded ${iconBgColors[severity]}`}>
        <TrendIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
      </div>
      <div className="flex items-baseline gap-1 sm:gap-1.5">
        <span className="text-[10px] sm:text-xs opacity-75">{metric}</span>
        <span className="text-xs sm:text-sm tabular-nums">
          {delta}
        </span>
      </div>
      <div className="h-2.5 sm:h-3 w-px bg-current opacity-20" />
      <span className="text-[10px] sm:text-xs tabular-nums opacity-90 whitespace-nowrap">{impact}</span>
    </div>
  );
}
