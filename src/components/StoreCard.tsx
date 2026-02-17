import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StoreCardProps {
  id: string;
  name: string;
  logo: string;
  category: string;
  selected?: boolean;
  onSelect?: (id: string) => void;
}

export const StoreCard = ({ 
  id, 
  name, 
  logo, 
  category, 
  selected, 
  onSelect 
}: StoreCardProps) => {
  return (
    <button
      onClick={() => onSelect?.(id)}
      className={cn(
        "relative flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200",
        "hover:shadow-md active:scale-98",
        selected 
          ? "border-primary bg-primary/5 shadow-glow" 
          : "border-border bg-card hover:border-primary/50"
      )}
    >
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
          <Check className="w-3 h-3 text-primary-foreground" />
        </div>
      )}
      <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center overflow-hidden mb-2">
        <img 
          src={logo} 
          alt={name} 
          className="w-10 h-10 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/40x40?text=" + name.charAt(0);
          }}
        />
      </div>
      <span className="text-sm font-medium text-center line-clamp-1">{name}</span>
      <span className="text-xs text-muted-foreground">{category}</span>
    </button>
  );
};
