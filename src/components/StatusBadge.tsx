import { cn } from "@/lib/utils";

export type RequestStatus = "open" | "reserved" | "matched" | "completed" | "cancelled";

interface StatusBadgeProps {
  status: RequestStatus;
  className?: string;
}

const statusConfig: Record<RequestStatus, { label: string; className: string }> = {
  open: {
    label: "Open",
    className: "bg-status-open/15 text-status-open border-status-open/30",
  },
  reserved: {
    label: "Reserved",
    className: "bg-status-reserved/15 text-status-reserved border-status-reserved/30",
  },
  matched: {
    label: "Matched",
    className: "bg-status-matched/15 text-status-matched border-status-matched/30",
  },
  completed: {
    label: "Completed",
    className: "bg-status-completed/15 text-status-completed border-status-completed/30",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-status-cancelled/15 text-status-cancelled border-status-cancelled/30",
  },
};

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border",
        config.className,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse-soft" />
      {config.label}
    </span>
  );
};
