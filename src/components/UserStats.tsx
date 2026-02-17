import { CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserStatsProps {
  successfulMatches: number;
  cancellations: number;
  className?: string;
  compact?: boolean;
}

export const UserStats = ({ 
  successfulMatches, 
  cancellations, 
  className,
  compact = false 
}: UserStatsProps) => {
  const reliabilityScore = successfulMatches > 0 
    ? Math.round((successfulMatches / (successfulMatches + cancellations)) * 100) 
    : 100;

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2 text-xs", className)}>
        <span className="flex items-center gap-1 text-status-matched">
          <CheckCircle className="w-3.5 h-3.5" />
          {successfulMatches}
        </span>
        {cancellations > 0 && (
          <span className="flex items-center gap-1 text-status-cancelled">
            <XCircle className="w-3.5 h-3.5" />
            {cancellations}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1 text-status-matched font-semibold">
          <CheckCircle className="w-4 h-4" />
          <span>{successfulMatches}</span>
        </div>
        <span className="text-xs text-muted-foreground">Matches</span>
      </div>
      <div className="w-px h-8 bg-border" />
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1 text-status-cancelled font-semibold">
          <XCircle className="w-4 h-4" />
          <span>{cancellations}</span>
        </div>
        <span className="text-xs text-muted-foreground">Cancelled</span>
      </div>
      <div className="w-px h-8 bg-border" />
      <div className="flex flex-col items-center">
        <span className="font-semibold text-primary">{reliabilityScore}%</span>
        <span className="text-xs text-muted-foreground">Reliable</span>
      </div>
    </div>
  );
};
