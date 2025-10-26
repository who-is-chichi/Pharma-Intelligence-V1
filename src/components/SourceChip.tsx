import { ExternalLink, FileText, Newspaper, Users } from "lucide-react";
import { Badge } from "./ui/badge";

interface SourceChipProps {
  domain: string;
  type?: "article" | "document" | "social" | "other";
  onClick?: (e?: React.MouseEvent) => void;
}

export function SourceChip({ domain, type = "other", onClick }: SourceChipProps) {
  const getIcon = () => {
    switch (type) {
      case "article":
        return <Newspaper className="h-2.5 w-2.5 sm:h-3 sm:w-3" />;
      case "document":
        return <FileText className="h-2.5 w-2.5 sm:h-3 sm:w-3" />;
      case "social":
        return <Users className="h-2.5 w-2.5 sm:h-3 sm:w-3" />;
      default:
        return <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />;
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case "article":
        return "border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20";
      case "document":
        return "border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20";
      case "social":
        return "border-pink-500/30 bg-pink-500/10 text-pink-400 hover:bg-pink-500/20";
      default:
        return "border-gray-500/30 bg-gray-500/10 text-gray-400 hover:bg-gray-500/20";
    }
  };

  return (
    <Badge
      variant="outline"
      className={`gap-1 sm:gap-1.5 cursor-pointer transition-all hover:scale-105 border px-1.5 sm:px-2.5 py-0.5 sm:py-1 ${getTypeColor()}`}
      onClick={onClick}
    >
      <div className="p-0.5 rounded bg-current/10">
        {getIcon()}
      </div>
      <span className="text-[10px] sm:text-xs truncate max-w-[100px] sm:max-w-none">{domain}</span>
    </Badge>
  );
}
