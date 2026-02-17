import { cn } from "@/lib/utils";
import { Check, MapPin, Navigation } from "lucide-react";

interface Step {
  id: string;
  label: string;
  icon: "navigation" | "mapPin" | "check";
}

const steps: Step[] = [
  { id: "onTheWay", label: "On my way", icon: "navigation" },
  { id: "atStore", label: "At the store", icon: "mapPin" },
  { id: "completed", label: "Completed", icon: "check" },
];

const iconMap = {
  navigation: Navigation,
  mapPin: MapPin,
  check: Check,
};

interface ConfirmationStepProps {
  currentStep: string;
  confirmedSteps: string[];
  partnerConfirmedSteps: string[];
  onConfirm: (stepId: string) => void;
  disabled?: boolean;
}

export const ConfirmationStep = ({
  currentStep,
  confirmedSteps,
  partnerConfirmedSteps,
  onConfirm,
  disabled,
}: ConfirmationStepProps) => {
  return (
    <div className="space-y-3">
      {steps.map((step, index) => {
        const Icon = iconMap[step.icon];
        const isConfirmed = confirmedSteps.includes(step.id);
        const isPartnerConfirmed = partnerConfirmedSteps.includes(step.id);
        const isCurrent = currentStep === step.id;
        const isPast = steps.findIndex(s => s.id === currentStep) > index;
        const isNext = steps.findIndex(s => s.id === currentStep) === index - 1;
        const canConfirm = isCurrent && !isConfirmed && !disabled;

        return (
          <div key={step.id} className="flex items-center gap-3">
            {/* Step indicator */}
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300",
              isConfirmed && isPartnerConfirmed 
                ? "bg-status-matched text-white" 
                : isConfirmed 
                  ? "bg-primary text-primary-foreground" 
                  : isCurrent 
                    ? "bg-primary/20 text-primary border-2 border-primary" 
                    : "bg-muted text-muted-foreground"
            )}>
              {isConfirmed && isPartnerConfirmed ? (
                <Check className="w-5 h-5" />
              ) : (
                <Icon className="w-5 h-5" />
              )}
            </div>

            {/* Step content */}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className={cn(
                  "font-medium",
                  isConfirmed || isCurrent ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.label}
                </span>
                
                {/* Status indicators */}
                <div className="flex items-center gap-2">
                  {isConfirmed && (
                    <span className="text-xs text-primary font-medium">You ✓</span>
                  )}
                  {isPartnerConfirmed && (
                    <span className="text-xs text-status-matched font-medium">Partner ✓</span>
                  )}
                </div>
              </div>
            </div>

            {/* Confirm button */}
            {canConfirm && (
              <button
                onClick={() => onConfirm(step.id)}
                className={cn(
                  "px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200",
                  "gradient-primary text-primary-foreground shadow-glow",
                  "hover:opacity-90 active:scale-95"
                )}
              >
                Confirm
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
