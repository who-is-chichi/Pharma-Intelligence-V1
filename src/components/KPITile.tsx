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
        return "text-[#66BB6A] bg-[#43A047]/10";
      case "down":
        return "text-[#EF5350] bg-[#E53935]/10";
      default:
        return "text-muted-foreground bg-muted/50";
    }
  };

  const getTrendBg = () => {
    switch (trend) {
      case "up":
        return "from-[#43A047]/5 to-[#43A047]/0";
      case "down":
        return "from-[#E53935]/5 to-[#E53935]/0";
      default:
        return "from-muted/5 to-muted/0";
    }
  };

  return (
    <Card className={`p-4 md:p-5 relative overflow-hidden transition-all duration-500 card-elevated group hover:scale-[1.02] hover:-translate-y-1 border border-border/50 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`} style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getTrendBg()} opacity-50`} />
      
      <div className="space-y-3 relative">
        <div className="text-sm text-muted-foreground tracking-wide uppercase truncate font-medium">{title}</div>
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-3">
          <div className="text-3xl font-semibold tabular-nums transition-all duration-300 group-hover:scale-105">
            {value}
          </div>
          {trendValue && (
            <div className={`flex items-center gap-1.5 text-sm px-2 py-1 rounded-full ${getTrendColor()} transition-all w-fit font-medium`}>
              {getTrendIcon()}
              <span className="tabular-nums truncate">{trendValue}</span>
            </div>
          )}
        </div>
        {range && (
          <div className="text-xs text-muted-foreground tabular-nums truncate font-medium">
            Range: {range}
          </div>
        )}
      </div>
    </Card>
  );
}
