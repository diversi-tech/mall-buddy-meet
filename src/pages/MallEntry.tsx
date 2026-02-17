import { useNavigate } from "react-router-dom";
import { MapPin, Loader2, ShoppingBag, Users, Zap, MapPinOff, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useGeolocation } from "@/hooks/useGeolocation";

export const MallEntry = () => {
  const navigate = useNavigate();
  const { 
    loading, 
    detectedMall, 
    permissionDenied, 
    error,
    requestLocation,
    simulateMallEntry 
  } = useGeolocation();

  const [showDemoOption, setShowDemoOption] = useState(false);

  // Show demo option after a delay if no mall detected
  useEffect(() => {
    if (!loading && !detectedMall) {
      const timer = setTimeout(() => setShowDemoOption(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [loading, detectedMall]);

  const handleActivate = () => {
    if (detectedMall) {
      localStorage.setItem("currentMall", detectedMall.name);
      localStorage.setItem("currentMallId", detectedMall.id);
      navigate("/feed");
    }
  };

  const handleDemoMode = () => {
    simulateMallEntry("westfield");
    localStorage.setItem("currentMall", "Westfield Mall");
    localStorage.setItem("currentMallId", "westfield");
    navigate("/feed");
  };

  const isDetecting = loading;
  const mallDetected = !!detectedMall;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Logo/Icon */}
        <div className={cn(
          "w-24 h-24 rounded-3xl flex items-center justify-center mb-8 transition-all duration-500",
          mallDetected 
            ? "gradient-primary shadow-glow" 
            : permissionDenied
              ? "bg-destructive/10"
              : "bg-secondary"
        )}>
          {isDetecting ? (
            <Loader2 className="w-10 h-10 text-muted-foreground animate-spin" />
          ) : permissionDenied ? (
            <MapPinOff className="w-10 h-10 text-destructive" />
          ) : mallDetected ? (
            <MapPin className="w-10 h-10 text-primary-foreground" />
          ) : (
            <MapPin className="w-10 h-10 text-muted-foreground" />
          )}
        </div>

        {/* Status Text */}
        {isDetecting ? (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Detecting your location...
            </h1>
            <p className="text-muted-foreground">
              Looking for nearby shopping malls
            </p>
          </>
        ) : permissionDenied ? (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Location access needed
            </h1>
            <p className="text-muted-foreground mb-4">
              Please enable location to find nearby malls
            </p>
            <button
              onClick={requestLocation}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </>
        ) : mallDetected ? (
          <>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-status-matched animate-pulse-soft" />
              <span className="text-sm font-medium text-status-matched">Mall Detected</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {detectedMall.name}
            </h1>
            <p className="text-muted-foreground mb-8">
              Ready to find match partners nearby
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              No mall detected
            </h1>
            <p className="text-muted-foreground mb-4">
              Please enter a shopping mall to use this app
            </p>
            <button
              onClick={requestLocation}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh Location
            </button>
          </>
        )}

        {/* Features */}
        {mallDetected && (
          <div className="w-full max-w-sm space-y-3 mb-8 animate-fade-in">
            <FeatureItem 
              icon={ShoppingBag} 
              text="Find promo partners instantly" 
            />
            <FeatureItem 
              icon={Users} 
              text="Join 1+1, 3+3 group deals" 
            />
            <FeatureItem 
              icon={Zap} 
              text="Real-time matching in this mall" 
            />
          </div>
        )}

        {/* Manual Selection & Demo Options */}
        {!mallDetected && showDemoOption && (
          <div className="mt-8 space-y-3 animate-fade-in">
            <button
              onClick={() => navigate("/select-mall")}
              className="w-full p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Select Mall Manually</span>
            </button>
            <button
              onClick={handleDemoMode}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              or try Demo Mode
            </button>
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="p-6 safe-area-bottom">
        {mallDetected && (
          <button
            onClick={handleActivate}
            className={cn(
              "w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200",
              "gradient-primary text-primary-foreground shadow-glow",
              "hover:opacity-90 active:scale-[0.98]",
              "animate-slide-up"
            )}
          >
            Start Matching
          </button>
        )}
      </div>
    </div>
  );
};

interface FeatureItemProps {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}

const FeatureItem = ({ icon: Icon, text }: FeatureItemProps) => (
  <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
      <Icon className="w-5 h-5 text-primary" />
    </div>
    <span className="text-sm font-medium text-foreground">{text}</span>
  </div>
);

export default MallEntry;
