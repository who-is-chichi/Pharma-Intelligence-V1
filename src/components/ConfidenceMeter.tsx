interface ConfidenceMeterProps {
  value: number; // 0-1
  showLabel?: boolean;
}

export function ConfidenceMeter({ value, showLabel = true }: ConfidenceMeterProps) {
  const percentage = Math.round(value * 100);
  
  const getConfidenceColor = (val: number) => {
    if (val >= 0.8) return "from-[#43A047] to-[#66BB6A]"; // Green = High
    if (val >= 0.5) return "from-[#FB8C00] to-[#FFA726]"; // Orange = Medium
    return "from-[#E53935] to-[#EF5350]"; // Red = Low
  };

  const getConfidenceLabel = (val: number) => {
    if (val >= 0.8) return "High";
    if (val >= 0.5) return "Medium";
    return "Low";
  };

  const getLabelColor = (val: number) => {
    if (val >= 0.8) return "text-[#66BB6A]";
    if (val >= 0.5) return "text-[#FFA726]";
    return "text-[#EF5350]";
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="flex-1 min-w-[80px] sm:min-w-[100px]">
        <div className="relative h-2 sm:h-2.5 bg-muted/30 rounded-full overflow-hidden backdrop-blur-sm border border-border/50">
          {/* Multi-segment background with pharma colors */}
          <div className="absolute inset-0 flex">
            <div className="flex-1 bg-[#E53935]/10" />
            <div className="flex-1 bg-[#FB8C00]/10" />
            <div className="flex-1 bg-[#43A047]/10" />
          </div>
          
          {/* Progress fill */}
          <div 
            className={`absolute top-0 left-0 h-full bg-gradient-to-r ${getConfidenceColor(value)} rounded-full transition-all duration-500`}
            style={{ width: `${percentage}%`, boxShadow: '0 0 12px rgba(255,255,255,0.1)' }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
      {showLabel && (
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-[75px] sm:min-w-[90px]">
          <div className={`h-1.5 w-1.5 rounded-full ${getLabelColor(value).replace('text-', 'bg-')} shadow-[0_0_8px] ${getLabelColor(value).replace('text-', 'shadow-')}`} />
          <span className={`text-[10px] sm:text-xs tabular-nums ${getLabelColor(value)} whitespace-nowrap`}>
            {getConfidenceLabel(value)} • {percentage}%
          </span>
        </div>
      )}
    </div>
  );
}
