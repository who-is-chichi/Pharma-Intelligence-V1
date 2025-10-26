interface ConfidenceMeterProps {
  value: number; // 0-1
  showLabel?: boolean;
}

export function ConfidenceMeter({ value, showLabel = true }: ConfidenceMeterProps) {
  const percentage = Math.round(value * 100);
  
  const getConfidenceColor = (val: number) => {
    if (val >= 0.8) return "from-emerald-500 to-emerald-400";
    if (val >= 0.6) return "from-blue-500 to-blue-400";
    if (val >= 0.4) return "from-amber-500 to-amber-400";
    return "from-red-500 to-red-400";
  };

  const getConfidenceLabel = (val: number) => {
    if (val >= 0.8) return "High";
    if (val >= 0.6) return "Medium";
    if (val >= 0.4) return "Low";
    return "Very Low";
  };

  const getLabelColor = (val: number) => {
    if (val >= 0.8) return "text-emerald-400";
    if (val >= 0.6) return "text-blue-400";
    if (val >= 0.4) return "text-amber-400";
    return "text-red-400";
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="flex-1 min-w-[80px] sm:min-w-[100px]">
        <div className="relative h-1.5 sm:h-2 bg-muted/30 rounded-full overflow-hidden backdrop-blur-sm">
          {/* Multi-segment background */}
          <div className="absolute inset-0 flex">
            <div className="flex-1 bg-red-500/10" />
            <div className="flex-1 bg-amber-500/10" />
            <div className="flex-1 bg-blue-500/10" />
            <div className="flex-1 bg-emerald-500/10" />
          </div>
          
          {/* Progress fill */}
          <div 
            className={`absolute top-0 left-0 h-full bg-gradient-to-r ${getConfidenceColor(value)} rounded-full transition-all duration-500 shadow-sm`}
            style={{ width: `${percentage}%` }}
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
      {showLabel && (
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-[75px] sm:min-w-[90px]">
          <div className={`h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full ${getLabelColor(value).replace('text-', 'bg-')}`} />
          <span className={`text-[10px] sm:text-xs tabular-nums ${getLabelColor(value)} whitespace-nowrap`}>
            {getConfidenceLabel(value)} • {percentage}%
          </span>
        </div>
      )}
    </div>
  );
}
