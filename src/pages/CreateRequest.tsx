import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Check, Search, X, Loader2 } from "lucide-react";
import { PromotionTypeSelector } from "@/components/PromotionTypeSelector";
import { StoreCategorySection } from "@/components/StoreCategorySection";
import { BottomNav } from "@/components/BottomNav";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { storeService, CATEGORY_ORDER, CATEGORY_LABELS } from "@/services";
import type { Store, StoreCategory } from "@/services";

export const CreateRequest = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [promotionType, setPromotionType] = useState("");
  const [selectedStore, setSelectedStore] = useState("");
  const [selectedStoreName, setSelectedStoreName] = useState("");
  const [itemCount, setItemCount] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  // Async data
  const [storesByCategory, setStoresByCategory] = useState<Record<StoreCategory, Store[]> | null>(null);
  const [searchResults, setSearchResults] = useState<Store[] | null>(null);
  const [loading, setLoading] = useState(true);

  const mallId = localStorage.getItem("currentMallId") || "westfield";

  // Load stores
  useEffect(() => {
    setLoading(true);
    storeService.getStoresByCategory(mallId).then((data) => {
      setStoresByCategory(data);
      setLoading(false);
    });
  }, [mallId]);

  // Search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    storeService.searchStores(mallId, searchQuery).then(setSearchResults);
  }, [mallId, searchQuery]);

  const handleSelectStore = (id: string) => {
    setSelectedStore(id);
    if (storesByCategory) {
      const allStores = Object.values(storesByCategory).flat();
      const store = allStores.find((s) => s.id === id);
      if (store) setSelectedStoreName(store.name);
    }
  };

  const canProceed = () => {
    if (step === 1) return promotionType !== "";
    if (step === 2) return selectedStore !== "";
    if (step === 3) return itemCount > 0;
    return false;
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate("/feed");
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate("/feed");
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">Create Request</h1>
          <div className="w-9" />
        </div>
        <div className="flex gap-1 px-4 pb-3">
          {[1, 2, 3].map((s) => (
            <div key={s} className={cn("flex-1 h-1 rounded-full transition-all duration-300", s <= step ? "gradient-primary" : "bg-muted")} />
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6">
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold mb-2">Select Promotion Type</h2>
            <p className="text-muted-foreground mb-6">Choose the type of deal you're looking for</p>
            <PromotionTypeSelector selected={promotionType} onSelect={setPromotionType} />
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold mb-2">Select Store</h2>
            <p className="text-muted-foreground mb-4">Choose where you want to shop</p>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="text" placeholder="Search stores..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10 pr-10" />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-secondary transition-colors">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : searchResults ? (
              <div>
                <p className="text-sm text-muted-foreground mb-3">
                  {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for "{searchQuery}"
                </p>
                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {searchResults.map((store) => (
                      <button
                        key={store.id}
                        onClick={() => handleSelectStore(store.id)}
                        className={cn(
                          "relative flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200",
                          "hover:shadow-md active:scale-98",
                          selectedStore === store.id ? "border-primary bg-primary/5 shadow-glow" : "border-border bg-card hover:border-primary/50"
                        )}
                      >
                        {selectedStore === store.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                        <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center overflow-hidden mb-2">
                          <img src={store.logo} alt={store.name} className="w-10 h-10 object-contain" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/40x40?text=" + store.name.charAt(0); }} />
                        </div>
                        <span className="text-sm font-medium text-center line-clamp-1">{store.name}</span>
                        <span className="text-xs text-muted-foreground">{CATEGORY_LABELS[store.category]}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No stores found</div>
                )}
              </div>
            ) : storesByCategory ? (
              <div>
                {CATEGORY_ORDER.map((category, index) => (
                  <StoreCategorySection
                    key={category}
                    category={category}
                    stores={storesByCategory[category]}
                    selectedStore={selectedStore}
                    onSelectStore={handleSelectStore}
                    defaultOpen={index < 2}
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold mb-2">How Many Items?</h2>
            <p className="text-muted-foreground mb-6">Select the number of items you want to purchase</p>
            <div className="flex items-center justify-center gap-6 py-8">
              <button onClick={() => setItemCount(Math.max(1, itemCount - 1))} disabled={itemCount <= 1} className={cn("w-14 h-14 rounded-full flex items-center justify-center transition-all", itemCount <= 1 ? "bg-muted text-muted-foreground" : "bg-secondary text-foreground hover:bg-secondary/80 active:scale-95")}>
                <Minus className="w-6 h-6" />
              </button>
              <div className="w-24 text-center">
                <span className="text-5xl font-bold text-foreground">{itemCount}</span>
                <p className="text-sm text-muted-foreground mt-1">{itemCount === 1 ? "item" : "items"}</p>
              </div>
              <button onClick={() => setItemCount(Math.min(10, itemCount + 1))} disabled={itemCount >= 10} className={cn("w-14 h-14 rounded-full flex items-center justify-center transition-all", itemCount >= 10 ? "bg-muted text-muted-foreground" : "bg-secondary text-foreground hover:bg-secondary/80 active:scale-95")}>
                <Plus className="w-6 h-6" />
              </button>
            </div>
            <div className="mt-8 p-4 rounded-xl bg-card border border-border">
              <h3 className="font-semibold mb-3">Request Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Promotion</span><span className="font-medium">{promotionType}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Store</span><span className="font-medium">{selectedStoreName}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Items</span><span className="font-medium">{itemCount}</span></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-16 left-0 right-0 p-4 bg-background/95 backdrop-blur-lg border-t border-border safe-area-bottom">
        <button onClick={handleNext} disabled={!canProceed()} className={cn("w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200", canProceed() ? "gradient-primary text-primary-foreground shadow-glow hover:opacity-90 active:scale-[0.98]" : "bg-muted text-muted-foreground")}>
          {step === 3 ? <span className="flex items-center justify-center gap-2"><Check className="w-5 h-5" />Create Request</span> : "Continue"}
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default CreateRequest;
