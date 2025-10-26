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
    success: "bg-[#43A047]/15 text-[#66BB6A] border-[#43A047]/40 shadow-[0_0_20px_rgba(67,160,71,0.2)]",
    warn: "bg-[#FB8C00]/15 text-[#FFA726] border-[#FB8C00]/40 shadow-[0_0_20px_rgba(251,140,0,0.2)]",
    danger: "bg-[#E53935]/15 text-[#EF5350] border-[#E53935]/40 shadow-[0_0_20px_rgba(229,57,53,0.2)]",
    neutral: "bg-[#0072B1]/15 text-[#0072B1] border-[#0072B1]/40 shadow-[0_0_20px_rgba(0,114,177,0.2)]",
  };

  const iconBgColors = {
    success: "bg-[#43A047]/25",
    warn: "bg-[#FB8C00]/25",
    danger: "bg-[#E53935]/25",
    neutral: "bg-[#0072B1]/25",
  };

  const TrendIcon = trend === "up" ? ArrowUp : ArrowDown;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border backdrop-blur-sm ${severityColors[severity]} transition-all hover:scale-105 hover:-translate-y-0.5 font-medium`}>
      <div className={`p-1 rounded ${iconBgColors[severity]}`}>
        <TrendIcon className="h-3 w-3" />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-xs opacity-80">{metric}</span>
        <span className="text-sm tabular-nums font-semibold">
          {delta}
        </span>
      </div>
      <div className="h-3 w-px bg-current opacity-25" />
      <span className="text-xs tabular-nums opacity-95 whitespace-nowrap">{impact}</span>
    </div>
  );
}
