import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Users, CheckCircle2 } from "lucide-react";
import { ConfirmationStep } from "@/components/ConfirmationStep";
import { cn } from "@/lib/utils";
import { useConfirmationSound } from "@/hooks/useConfirmationSound";

export const MatchConfirmation = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentStep, setCurrentStep] = useState("onTheWay");
  const [confirmedSteps, setConfirmedSteps] = useState<string[]>([]);
  const [partnerConfirmedSteps, setPartnerConfirmedSteps] = useState<string[]>([]);
  const [timeRemaining, setTimeRemaining] = useState(15 * 60); // 15 minutes
  const [isMatched, setIsMatched] = useState(false);
  
  const { triggerConfirmation } = useConfirmationSound();

  // Simulate partner confirmations
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setPartnerConfirmedSteps(["onTheWay"]);
    }, 3000);
    
    const timer2 = setTimeout(() => {
      if (confirmedSteps.includes("atStore")) {
        setPartnerConfirmedSteps(["onTheWay", "atStore"]);
      }
    }, 8000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [confirmedSteps]);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Check for match - triggers sound + vibration when both confirm at store
  useEffect(() => {
    if (
      confirmedSteps.includes("atStore") && 
      partnerConfirmedSteps.includes("atStore") &&
      !isMatched
    ) {
      setIsMatched(true);
      // Trigger confirmation sound and vibration
      triggerConfirmation();
      setCurrentStep("completed");
    }
  }, [confirmedSteps, partnerConfirmedSteps, isMatched, triggerConfirmation]);

  const handleConfirm = (stepId: string) => {
    setConfirmedSteps([...confirmedSteps, stepId]);
    
    if (stepId === "onTheWay") {
      setCurrentStep("atStore");
    } else if (stepId === "atStore") {
      // Wait for partner
    } else if (stepId === "completed") {
      navigate("/feed");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">Match in Progress</h1>
          <div className="flex items-center gap-1 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className={cn(
              "font-mono font-medium",
              timeRemaining < 300 ? "text-status-cancelled" : "text-foreground"
            )}>
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>
      </header>

      {/* Match Success Banner */}
      {isMatched && (
        <div className="mx-4 mt-4 p-4 rounded-xl gradient-success text-white animate-bounce-subtle">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Match Confirmed!</h3>
              <p className="text-sm opacity-90">Both of you are at the store</p>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="px-4 py-6">
        {/* Store Info */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border mb-6">
          <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center">
            <img 
              src="https://logo.clearbit.com/nike.com" 
              alt="Nike"
              className="w-10 h-10 object-contain"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold">Nike</h2>
            <p className="text-sm text-muted-foreground">1 + 1 • 2 items</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-status-reserved/10">
            <Users className="w-4 h-4 text-status-reserved" />
            <span className="text-sm font-medium text-status-reserved">Reserved</span>
          </div>
        </div>

        {/* Partner Status */}
        <div className="p-4 rounded-xl bg-card border border-border mb-6">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            Your Partner
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-bold text-primary">P</span>
              </div>
              <div>
                <p className="font-medium">Partner User</p>
                <p className="text-xs text-muted-foreground">12 successful matches</p>
              </div>
            </div>
            <div className={cn(
              "w-3 h-3 rounded-full",
              partnerConfirmedSteps.includes("atStore") 
                ? "bg-status-matched" 
                : partnerConfirmedSteps.includes("onTheWay")
                  ? "bg-status-reserved animate-pulse-soft"
                  : "bg-muted"
            )} />
          </div>
        </div>

        {/* Confirmation Steps */}
        <div className="p-4 rounded-xl bg-card border border-border">
          <h3 className="font-semibold mb-4">Confirmation Steps</h3>
          <ConfirmationStep
            currentStep={currentStep}
            confirmedSteps={confirmedSteps}
            partnerConfirmedSteps={partnerConfirmedSteps}
            onConfirm={handleConfirm}
          />
        </div>

        {/* Complete Button (shows after match) */}
        {isMatched && !confirmedSteps.includes("completed") && (
          <div className="mt-6">
            <button
              onClick={() => handleConfirm("completed")}
              className={cn(
                "w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200",
                "gradient-success text-white shadow-lg",
                "hover:opacity-90 active:scale-[0.98]"
              )}
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Mark as Completed
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchConfirmation;
