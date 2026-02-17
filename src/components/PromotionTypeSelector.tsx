import { cn } from "@/lib/utils";
import { Check, Users, Package } from "lucide-react";

interface PromotionType {
  id: string;
  label: string;
  description: string;
  icon: "users" | "package";
}

const promotionTypes: PromotionType[] = [
  { id: "1+1", label: "1 + 1", description: "Buy one, get one", icon: "users" },
  { id: "2+2", label: "2 + 2", description: "Two items each", icon: "users" },
  { id: "3+3", label: "3 + 3", description: "Three items each", icon: "users" },
  { id: "custom", label: "Custom", description: "Specify items", icon: "package" },
];

interface PromotionTypeSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

export const PromotionTypeSelector = ({ selected, onSelect }: PromotionTypeSelectorProps) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {promotionTypes.map((type) => {
        const isSelected = selected === type.id;
        const Icon = type.icon === "users" ? Users : Package;
        
        return (
          <button
            key={type.id}
            onClick={() => onSelect(type.id)}
            className={cn(
              "relative flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200",
              "hover:shadow-md active:scale-98",
              isSelected 
                ? "border-primary bg-primary/5 shadow-glow" 
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            {isSelected && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                <Check className="w-3 h-3 text-primary-foreground" />
              </div>
            )}
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center mb-2",
              isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            )}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold">{type.label}</span>
            <span className="text-xs text-muted-foreground">{type.description}</span>
          </button>
        );
      })}
    </div>
  );
};
