import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MallHeader } from "@/components/MallHeader";
import { BottomNav } from "@/components/BottomNav";
import { RequestCard } from "@/components/RequestCard";
import { Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data for demonstration
const mockRequests = [
  {
    id: "1",
    storeName: "Nike",
    storeLogo: "https://logo.clearbit.com/nike.com",
    promotionType: "1 + 1",
    itemCount: 2,
    status: "open" as const,
    createdAt: new Date(Date.now() - 5 * 60000),
    creatorStats: { successfulMatches: 12, cancellations: 1 },
  },
  {
    id: "2",
    storeName: "Zara",
    storeLogo: "https://logo.clearbit.com/zara.com",
    promotionType: "3 + 3",
    itemCount: 3,
    status: "open" as const,
    createdAt: new Date(Date.now() - 12 * 60000),
    creatorStats: { successfulMatches: 8, cancellations: 0 },
  },
  {
    id: "3",
    storeName: "Sephora",
    storeLogo: "https://logo.clearbit.com/sephora.com",
    promotionType: "2 + 2",
    itemCount: 2,
    status: "open" as const,
    createdAt: new Date(Date.now() - 25 * 60000),
    creatorStats: { successfulMatches: 25, cancellations: 2 },
  },
  {
    id: "4",
    storeName: "H&M",
    storeLogo: "https://logo.clearbit.com/hm.com",
    promotionType: "1 + 1",
    itemCount: 1,
    status: "open" as const,
    createdAt: new Date(Date.now() - 3 * 60000),
    creatorStats: { successfulMatches: 5, cancellations: 0 },
  },
];

const filterTabs = ["All", "1+1", "2+2", "3+3"];

export const Feed = () => {
  const navigate = useNavigate();
  const mallName = localStorage.getItem("currentMall") || "Westfield Mall";
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRequests = mockRequests.filter((req) => {
    const matchesFilter = activeFilter === "All" || req.promotionType.replace(" ", "") === activeFilter;
    const matchesSearch = req.storeName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <MallHeader mallName={mallName} />

      {/* Search & Filter */}
      <div className="sticky top-14 z-30 bg-background/95 backdrop-blur-lg px-4 py-3 border-b border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search stores..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="p-2.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
                activeFilter === tab
                  ? "gradient-primary text-primary-foreground shadow-glow"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Request List */}
      <div className="px-4 py-4 space-y-3">
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request, index) => (
            <div 
              key={request.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <RequestCard
                {...request}
                onClick={() => navigate(`/request/${request.id}`)}
              />
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">No requests found</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters or be the first to create one!
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Feed;
