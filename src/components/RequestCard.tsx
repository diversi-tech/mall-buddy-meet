import { cn } from "@/lib/utils";
import { StatusBadge, type RequestStatus } from "./StatusBadge";
import { UserStats } from "./UserStats";
import { Clock, MapPin, ChevronRight } from "lucide-react";

interface RequestCardProps {
  id: string;
  storeName: string;
  storeLogo: string;
  promotionType: string;
  itemCount: number;
  status: RequestStatus;
  createdAt: Date;
  creatorStats: {
    successfulMatches: number;
    cancellations: number;
  };
  onClick?: () => void;
  className?: string;
}

export const RequestCard = ({
  storeName,
  storeLogo,
  promotionType,
  itemCount,
  status,
  createdAt,
  creatorStats,
  onClick,
  className,
}: RequestCardProps) => {
  const timeAgo = getTimeAgo(createdAt);

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 p-4 rounded-xl bg-card border border-border",
        "transition-all duration-200 hover:shadow-md hover:border-primary/30",
        "active:scale-[0.99] text-left",
        className
      )}
    >
      {/* Store Logo */}
      <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 overflow-hidden">
        <img 
          src={storeLogo} 
          alt={storeName} 
          className="w-10 h-10 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/40x40?text=" + storeName.charAt(0);
          }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-foreground truncate">{storeName}</h3>
          <StatusBadge status={status} />
        </div>
        
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
          <span className="font-medium text-foreground">{promotionType}</span>
          <span>•</span>
          <span>{itemCount} item{itemCount > 1 ? 's' : ''}</span>
        </div>

        <div className="flex items-center justify-between">
          <UserStats 
            successfulMatches={creatorStats.successfulMatches} 
            cancellations={creatorStats.cancellations} 
            compact 
          />
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{timeAgo}</span>
          </div>
        </div>
      </div>

      {/* Arrow */}
      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
    </button>
  );
};

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  
  return `${Math.floor(diffHours / 24)}d ago`;
}
