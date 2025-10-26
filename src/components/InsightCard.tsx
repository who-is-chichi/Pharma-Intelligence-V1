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
      className={`p-3 sm:p-4 cursor-pointer transition-all duration-300 border-l-4 ${getSeverityBorderColor()} hover:shadow-lg hover:scale-[1.01] group card-elevated`}
      onClick={onClick}
    >
      <div className="space-y-2.5 sm:space-y-3">
        {/* Header */}
        <div className="space-y-1.5 sm:space-y-2">
          <h3 className="text-sm sm:text-base group-hover:text-primary transition-colors leading-snug">{title}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{summary}</p>
        </div>

        {/* Impact & Confidence */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <ImpactPill {...impact} />
          <div className="flex-1 w-full sm:min-w-[200px]">
            <ConfidenceMeter value={confidence} />
          </div>
        </div>

        {/* Sources & Meta */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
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
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{time}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2 pt-2 border-t border-border overflow-x-auto">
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
