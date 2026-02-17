import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { UserStats } from "@/components/UserStats";
import { Settings, Shield, HelpCircle, LogOut, ChevronRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Shield, label: "Privacy Settings", path: "/privacy" },
  { icon: HelpCircle, label: "About Us", path: "/about" },
  { icon: Settings, label: "App Settings", path: "/settings" },
];

export const Profile = () => {
  const navigate = useNavigate();
  const mallName = localStorage.getItem("currentMall") || "Westfield Mall";

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border safe-area-top">
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold mb-1">Your Profile</h1>
          <p className="text-muted-foreground flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            Currently at {mallName}
          </p>
        </div>
      </header>

      {/* Profile Card */}
      <div className="px-4 -mt-0">
        <div className="p-6 rounded-xl bg-card border border-border mt-4 animate-fade-in">
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-glow">
              <span className="text-3xl font-bold text-primary-foreground">A</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">Anonymous User</h2>
              <p className="text-sm text-muted-foreground">Member since Jan 2024</p>
            </div>
          </div>

          {/* Stats */}
          <div className="p-4 rounded-lg bg-secondary/50">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Your Stats</h3>
            <UserStats 
              successfulMatches={15} 
              cancellations={2} 
            />
          </div>
        </div>
      </div>

      {/* Activity Summary */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold mb-3 px-1">Activity</h3>
        <div className="grid grid-cols-3 gap-3">
          <ActivityCard label="Active" value="2" color="primary" />
          <ActivityCard label="Completed" value="15" color="success" />
          <ActivityCard label="Cancelled" value="2" color="warning" />
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold mb-3 px-1">Settings</h3>
        <div className="rounded-xl bg-card border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-4 hover:bg-secondary/50 transition-colors",
                index !== menuItems.length - 1 && "border-b border-border"
              )}
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <span className="flex-1 text-left font-medium">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 mt-6">
        <button className="w-full flex items-center gap-3 px-4 py-4 rounded-xl bg-card border border-border hover:bg-destructive/5 transition-colors group">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-destructive" />
          </div>
          <span className="flex-1 text-left font-medium text-destructive">Leave Mall</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

interface ActivityCardProps {
  label: string;
  value: string;
  color: "primary" | "success" | "warning";
}

const colorClasses = {
  primary: "text-primary",
  success: "text-status-matched",
  warning: "text-status-reserved",
};

const ActivityCard = ({ label, value, color }: ActivityCardProps) => (
  <div className="p-4 rounded-xl bg-card border border-border text-center">
    <p className={cn("text-2xl font-bold", colorClasses[color])}>{value}</p>
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>
);

export default Profile;
