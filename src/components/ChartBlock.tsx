import { Card } from "./ui/card";
import { HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface ChartBlockProps {
  title: string;
  helpText?: string;
  children: React.ReactNode;
}

export function ChartBlock({ title, helpText, children }: ChartBlockProps) {
  return (
    <Card className="p-3 sm:p-4 md:p-6 card-elevated group hover:shadow-xl transition-all duration-300">
      <div className="space-y-3 sm:space-y-4 md:space-y-5">
        <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-border/50">
          <h3 className="text-sm sm:text-base group-hover:text-primary transition-colors truncate pr-2">{title}</h3>
          {helpText && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-full hover:bg-primary/10 flex-shrink-0">
                    <HelpCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-popover/95 backdrop-blur-sm shadow-xl">
                  <p className="text-xs sm:text-sm">{helpText}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        <div className="w-full">{children}</div>
      </div>
    </Card>
  );
}
