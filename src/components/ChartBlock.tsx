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
    <Card 
      className="p-4 md:p-6 card-elevated group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-border/50"
      style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}
    >
      <div className="space-y-4 md:space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-border/50">
          <h3 className="text-base font-semibold group-hover:text-[#0072B1] transition-colors truncate pr-2">{title}</h3>
          {helpText && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-muted-foreground hover:text-[#0072B1] transition-colors p-1 rounded-full hover:bg-[#0072B1]/10 flex-shrink-0">
                    <HelpCircle className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-glass shadow-xl">
                  <p className="text-sm">{helpText}</p>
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
