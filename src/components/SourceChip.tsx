import { ExternalLink, FileText, Newspaper, Users } from "lucide-react";
import { Badge } from "./ui/badge";

interface SourceChipProps {
  domain: string;
  type?: "article" | "document" | "social" | "other";
  count?: number;
  onClick?: (e?: React.MouseEvent) => void;
}

export function SourceChip({ domain, type = "other", count, onClick }: SourceChipProps) {
  const getIcon = () => {
    switch (type) {
      case "article":
        return <Newspaper className="h-3 w-3" />;
      case "document":
        return <FileText className="h-3 w-3" />;
      case "social":
        return <Users className="h-3 w-3" />;
      default:
        return <ExternalLink className="h-3 w-3" />;
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case "article":
        return "bg-[#0072B1]/90 text-white border-[#0072B1] hover:bg-[#0072B1] shadow-[0_2px_8px_rgba(0,114,177,0.3)]";
      case "document":
        return "bg-[#8E24AA]/90 text-white border-[#8E24AA] hover:bg-[#8E24AA] shadow-[0_2px_8px_rgba(142,36,170,0.3)]";
      case "social":
        return "bg-[#00BFA5]/90 text-white border-[#00BFA5] hover:bg-[#00BFA5] shadow-[0_2px_8px_rgba(0,191,165,0.3)]";
      default:
        return "bg-slate-600/90 text-white border-slate-600 hover:bg-slate-600 shadow-[0_2px_8px_rgba(71,85,105,0.3)]";
    }
  };

  return (
    <Badge
      variant="outline"
      className={`gap-1.5 cursor-pointer transition-all hover:scale-105 hover:-translate-y-0.5 border px-2.5 py-1 font-medium ${getTypeColor()}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-center">
        {getIcon()}
      </div>
      <span className="text-xs truncate max-w-[100px] sm:max-w-none">{domain}</span>
      {count !== undefined && (
        <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] tabular-nums">
          {count}
        </span>
      )}
    </Badge>
  );
}
