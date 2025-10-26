import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImpactPill } from "./ImpactPill";
import { ConfidenceMeter } from "./ConfidenceMeter";
import { SourceChip } from "./SourceChip";
import { UserPlus, BookmarkPlus, BellOff, EyeOff, Clock } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface InsightCardProps {
  id: string;
  title: string;
  summary: string;
  impact: {
    metric: string;
    delta: string;
    impact: string;
    trend: "up" | "down";
    severity?: "success" | "warn" | "danger" | "neutral";
  };
  confidence: number;
  sources: Array<{ domain: string; type?: "article" | "document" | "social" | "other" }>;
  time: string;
  onClick?: () => void;
}

export function InsightCard({
  id,
  title,
  summary,
  impact,
  confidence,
  sources,
  time,
  onClick,
}: InsightCardProps) {
  const getSeverityBorderColor = () => {
    switch (impact.severity) {
      case "success":
        return "border-l-emerald-500";
      case "warn":
        return "border-l-amber-500";
      case "danger":
        return "border-l-red-500";
      default:
        return "border-l-primary";
    }
  };

  return (
    <Card 
      className={`p-4 cursor-pointer transition-all duration-300 border-l-4 ${getSeverityBorderColor()} hover:shadow-xl hover:-translate-y-1 group border border-border/50 bg-card/95 backdrop-blur-sm`}
      onClick={onClick}
      style={{ 
        boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)'
      }}
    >
      <div className="space-y-3">
        {/* Header with metadata */}
        <div className="flex items-start justify-between gap-3 pb-2 border-b border-border/30">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold group-hover:text-[#0072B1] transition-colors leading-tight mb-1.5">{title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{time}</span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div>
          <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>
        </div>

        {/* Impact & Confidence */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <ImpactPill {...impact} />
          <div className="flex-1 w-full sm:min-w-[200px]">
            <ConfidenceMeter value={confidence} />
          </div>
        </div>

        {/* Sources */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-border/30">
          <span className="text-xs text-muted-foreground mr-1">Sources:</span>
          {sources.map((source, idx) => (
            <SourceChip
              key={idx}
              domain={source.domain}
              type={source.type}
              onClick={(e) => {
                e?.stopPropagation();
              }}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2 pt-3 border-t border-border/50 overflow-x-auto">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="text-xs px-2 sm:px-3"
                >
                  <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-1" />
                  <span className="hidden sm:inline">Assign</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Assign to team member</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="text-xs px-2 sm:px-3 whitespace-nowrap"
                >
                  <BookmarkPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-1" />
                  <span className="hidden sm:inline">Add to Brief</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add to executive brief</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="text-xs px-2 sm:px-3"
                >
                  <BellOff className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-1" />
                  <span className="hidden sm:inline">Snooze</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Snooze for 24h</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="text-xs px-2 sm:px-3"
                >
                  <EyeOff className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-1" />
                  <span className="hidden sm:inline">Mute</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Mute this signal</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </Card>
  );
}
