import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight, MapPin, Search, Globe, Building2, X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { mallService } from "@/services";
import type { Country, City, Mall, MallWithLocation } from "@/services";

type Step = "country" | "city" | "mall";

export const SelectMall = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("country");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Async data states
  const [directory, setDirectory] = useState<Awaited<ReturnType<typeof mallService.getDirectory>>>([]);
  const [citiesList, setCitiesList] = useState<(City & { mallCount: number })[]>([]);
  const [mallsList, setMallsList] = useState<Mall[]>([]);
  const [searchResults, setSearchResults] = useState<MallWithLocation[] | null>(null);
  const [loading, setLoading] = useState(true);

  // Load directory on mount
  useEffect(() => {
    mallService.getDirectory().then((d) => {
      setDirectory(d);
      setLoading(false);
    });
  }, []);

  // Load cities when country changes
  useEffect(() => {
    if (!selectedCountry) return;
    const entry = directory.find((d) => d.id === selectedCountry.id);
    setCitiesList(entry?.cities ?? []);
  }, [selectedCountry, directory]);

  // Load malls when city changes
  useEffect(() => {
    if (!selectedCity) return;
    setLoading(true);
    mallService.getMallsByCity(selectedCity.id).then((m) => {
      setMallsList(m);
      setLoading(false);
    });
  }, [selectedCity]);

  // Search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    mallService.searchMalls(searchQuery).then(setSearchResults);
  }, [searchQuery]);

  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
    setStep("city");
    setSearchQuery("");
  };

  const handleSelectCity = (city: City & { mallCount: number }) => {
    setSelectedCity(city);
    setStep("mall");
    setSearchQuery("");
  };

  const handleSelectMall = (mall: Mall | MallWithLocation) => {
    const cityName = "cityName" in mall ? mall.cityName : selectedCity?.name ?? "";
    localStorage.setItem("currentMall", `${mall.name}, ${cityName}`);
    localStorage.setItem("currentMallId", mall.id);
    navigate("/feed");
  };

  const handleBack = () => {
    if (step === "mall") {
      setStep("city");
      setSelectedCity(null);
    } else if (step === "city") {
      setStep("country");
      setSelectedCountry(null);
    } else {
      navigate("/");
    }
    setSearchQuery("");
  };

  const stepLabel = step === "country" ? "Select Country" : step === "city" ? "Select City" : "Select Mall";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">{stepLabel}</h1>
          <div className="w-9" />
        </div>
        <div className="flex items-center gap-1 px-4 pb-3 text-xs text-muted-foreground overflow-x-auto">
          <Globe className="w-3 h-3 shrink-0" />
          {selectedCountry && (
            <>
              <ChevronRight className="w-3 h-3 shrink-0" />
              <span className="whitespace-nowrap">{selectedCountry.name}</span>
            </>
          )}
          {selectedCity && (
            <>
              <ChevronRight className="w-3 h-3 shrink-0" />
              <span className="whitespace-nowrap">{selectedCity.name}</span>
            </>
          )}
        </div>
      </header>

      {/* Search */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search malls worldwide..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10 pr-10" />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-secondary transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-2">
        {loading && !searchResults ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : searchResults ? (
          <div>
            <p className="text-sm text-muted-foreground mb-3">
              {searchResults.length} result{searchResults.length !== 1 ? "s" : ""}
            </p>
            {searchResults.length > 0 ? (
              <div className="space-y-2">
                {searchResults.map((mall) => (
                  <MallListItem key={mall.id} mall={mall} onSelect={() => handleSelectMall(mall)} />
                ))}
              </div>
            ) : (
              <EmptyState message="No malls found" />
            )}
          </div>
        ) : step === "country" ? (
          <div className="space-y-2">
            {directory.map((c) => (
              <button
                key={c.id}
                onClick={() => handleSelectCountry(c)}
                className="w-full flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all active:scale-[0.98]"
              >
                <span className="text-2xl">{c.flag}</span>
                <div className="flex-1 text-left">
                  <span className="font-medium text-foreground">{c.name}</span>
                  <p className="text-xs text-muted-foreground">
                    {c.cityCount} {c.cityCount === 1 ? "city" : "cities"} · {c.mallCount} malls
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        ) : step === "city" ? (
          <div className="space-y-2">
            {citiesList.map((city) => (
              <button
                key={city.id}
                onClick={() => handleSelectCity(city)}
                className="w-full flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <span className="font-medium text-foreground">{city.name}</span>
                  <p className="text-xs text-muted-foreground">{city.mallCount} malls</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {mallsList.map((mall) => (
              <MallListItem key={mall.id} mall={mall} onSelect={() => handleSelectMall(mall)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const MallListItem = ({ mall, onSelect }: { mall: Mall | MallWithLocation; onSelect: () => void }) => (
  <button
    onClick={onSelect}
    className="w-full flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-sm transition-all active:scale-[0.98]"
  >
    <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
      <MapPin className="w-5 h-5 text-primary-foreground" />
    </div>
    <div className="flex-1 text-left">
      <span className="font-medium text-foreground">{mall.name}</span>
      {"cityName" in mall && (
        <p className="text-xs text-muted-foreground">{mall.cityName}, {mall.countryName}</p>
      )}
    </div>
    <ChevronRight className="w-5 h-5 text-muted-foreground" />
  </button>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="text-center py-12">
    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
      <Search className="w-8 h-8 text-muted-foreground" />
    </div>
    <p className="text-muted-foreground">{message}</p>
  </div>
);

export default SelectMall;
