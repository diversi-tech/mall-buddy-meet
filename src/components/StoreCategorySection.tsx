import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { CATEGORY_LABELS } from "@/services";
import type { Store, StoreCategory } from "@/services";
import { StoreCard } from "./StoreCard";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface StoreCategorySectionProps {
  category: StoreCategory;
  stores: Store[];
  selectedStore: string;
  onSelectStore: (id: string) => void;
  defaultOpen?: boolean;
}

export const StoreCategorySection = ({
  category,
  stores,
  selectedStore,
  onSelectStore,
  defaultOpen = true,
}: StoreCategorySectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (stores.length === 0) return null;

  const hasSelectedStore = stores.some((s) => s.id === selectedStore);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mb-4">
      <CollapsibleTrigger className="flex items-center justify-between w-full py-2 px-1 group">
        <div className="flex items-center gap-2">
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          )}
          <span className="font-semibold text-foreground">
            {CATEGORY_LABELS[category]}
          </span>
          <span className="text-xs text-muted-foreground">
            ({stores.length})
          </span>
        </div>
        {hasSelectedStore && !isOpen && (
          <div className="w-2 h-2 rounded-full bg-primary" />
        )}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="grid grid-cols-3 gap-3 pt-2 pb-3">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              id={store.id}
              name={store.name}
              logo={store.logo}
              category={CATEGORY_LABELS[store.category]}
              selected={selectedStore === store.id}
              onSelect={onSelectStore}
            />
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
