import { MapPin, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MallHeaderProps {
  mallName: string;
  isActive?: boolean;
  className?: string;
}

export const MallHeader = ({ mallName, isActive = true, className }: MallHeaderProps) => {
  return (
    <header className={cn(
      "sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top",
      className
    )}>
      <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-2 h-2 rounded-full",
            isActive ? "bg-status-matched animate-pulse-soft" : "bg-muted"
          )} />
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-semibold text-foreground">{mallName}</span>
          </div>
        </div>
        <button className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 transition-colors">
          <span className="text-sm font-medium">All Stores</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
