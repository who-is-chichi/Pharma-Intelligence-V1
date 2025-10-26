import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { Card } from "./ui/card";
import { useEffect, useState } from "react";

interface KPITileProps {
  title: string;
  value: string;
  range?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
}

export function KPITile({ title, value, range, trend = "neutral", trendValue }: KPITileProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4" />;
      case "down":
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Minus className="h-4 w-4" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-emerald-400 bg-emerald-500/10";
      case "down":
        return "text-red-400 bg-red-500/10";
      default:
        return "text-muted-foreground bg-muted/50";
    }
  };

  const getTrendBg = () => {
    switch (trend) {
      case "up":
        return "from-emerald-500/5 to-emerald-500/0";
      case "down":
        return "from-red-500/5 to-red-500/0";
      default:
        return "from-muted/5 to-muted/0";
    }
  };

  return (
    <Card className={`p-3 sm:p-4 md:p-5 relative overflow-hidden transition-all duration-500 card-elevated group hover:scale-[1.02] ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`}>
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getTrendBg()} opacity-50`} />
      
      <div className="space-y-2 sm:space-y-3 relative">
        <div className="text-xs sm:text-sm text-muted-foreground tracking-wide uppercase truncate">{title}</div>
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
          <div className="text-2xl sm:text-3xl tabular-nums transition-all duration-300 group-hover:scale-105">
            {value}
          </div>
          {trendValue && (
            <div className={`flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full ${getTrendColor()} transition-all w-fit`}>
              {getTrendIcon()}
              <span className="tabular-nums truncate">{trendValue}</span>
            </div>
          )}
        </div>
        {range && (
          <div className="text-xs text-muted-foreground tabular-nums truncate">
            Range: {range}
          </div>
        )}
      </div>
    </Card>
  );
}
