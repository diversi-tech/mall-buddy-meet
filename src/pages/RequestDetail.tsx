import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock, AlertCircle } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { UserStats } from "@/components/UserStats";
import { cn } from "@/lib/utils";

// Mock data - would come from backend
const mockRequest = {
  id: "1",
  storeName: "Nike",
  storeLogo: "https://logo.clearbit.com/nike.com",
  promotionType: "1 + 1",
  itemCount: 2,
  status: "open" as const,
  createdAt: new Date(Date.now() - 5 * 60000),
  creatorStats: { successfulMatches: 12, cancellations: 1 },
};

export const RequestDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = () => {
    setIsJoining(true);
    // Simulate API call
    setTimeout(() => {
      navigate(`/match/${id}`);
    }, 1000);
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
          <h1 className="font-semibold">Request Details</h1>
          <div className="w-9" />
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6">
        {/* Store Card */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border mb-6 animate-fade-in">
          <div className="w-20 h-20 rounded-xl bg-secondary flex items-center justify-center">
            <img 
              src={mockRequest.storeLogo} 
              alt={mockRequest.storeName}
              className="w-14 h-14 object-contain"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold">{mockRequest.storeName}</h2>
              <StatusBadge status={mockRequest.status} />
            </div>
            <p className="text-lg font-medium text-primary">{mockRequest.promotionType}</p>
            <p className="text-sm text-muted-foreground">{mockRequest.itemCount} items</p>
          </div>
        </div>

        {/* Creator Info */}
        <div className="p-4 rounded-xl bg-card border border-border mb-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <h3 className="font-semibold mb-3">Posted by</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">U</span>
              </div>
              <div>
                <p className="font-medium">Anonymous User</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  5 minutes ago
                </p>
              </div>
            </div>
            <UserStats 
              successfulMatches={mockRequest.creatorStats.successfulMatches}
              cancellations={mockRequest.creatorStats.cancellations}
              compact
            />
          </div>
        </div>

        {/* Trust Stats */}
        <div className="p-4 rounded-xl bg-card border border-border mb-6 animate-fade-in" style={{ animationDelay: "150ms" }}>
          <h3 className="font-semibold mb-4">Trust Score</h3>
          <UserStats 
            successfulMatches={mockRequest.creatorStats.successfulMatches}
            cancellations={mockRequest.creatorStats.cancellations}
          />
        </div>

        {/* Warning */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-status-reserved/10 border border-status-reserved/20 mb-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <AlertCircle className="w-5 h-5 text-status-reserved flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground mb-1">Important</p>
            <p className="text-muted-foreground">
              By joining, you commit to meeting at the store within 15 minutes. 
              Repeated no-shows may affect your visibility in future matches.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-lg border-t border-border safe-area-bottom">
        <button
          onClick={handleJoin}
          disabled={isJoining}
          className={cn(
            "w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200",
            "gradient-accent text-accent-foreground shadow-lg",
            "hover:opacity-90 active:scale-[0.98]",
            isJoining && "opacity-70"
          )}
        >
          {isJoining ? "Joining..." : "Join Request"}
        </button>
      </div>
    </div>
  );
};

export default RequestDetail;
