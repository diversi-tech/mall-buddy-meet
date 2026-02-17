import { ArrowLeft, Users, ShoppingBag, Heart, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";

const values = [
  {
    icon: Users,
    title: "Community First",
    description: "We believe shopping is better together. By connecting people in the same mall, we create real-time opportunities to save.",
  },
  {
    icon: ShoppingBag,
    title: "Smarter Shopping",
    description: "Group promotions like 1+1 or 3+3 deals are everywhere — but finding a partner shouldn't be hard. We make it instant.",
  },
  {
    icon: Heart,
    title: "Privacy by Design",
    description: "No profiles, no tracking, no chat. We only connect you when it matters — inside the mall, in real time.",
  },
  {
    icon: Zap,
    title: "Built for Speed",
    description: "From match to checkout in minutes. No waiting, no complexity — just tap, meet, and save.",
  },
];

export const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">About Us</h1>
          <div className="w-9" />
        </div>
      </header>

      <div className="px-4 py-8 max-w-lg mx-auto">
        {/* Hero text */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5 shadow-glow">
            <ShoppingBag className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">MallMatch</h2>
          <p className="text-muted-foreground leading-relaxed">
            MallMatch was created to build a collaborative shopping experience where
            users help each other participate in discounts and shared offers. Our goal
            is to turn shopping into a smarter, community-driven experience that allows
            people to save money together.
          </p>
        </div>

        {/* Values */}
        <div className="space-y-4">
          {values.map((item, index) => (
            <div
              key={item.title}
              className="flex gap-4 p-4 rounded-xl bg-card border border-border animate-fade-in"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-muted-foreground mt-10">
          MallMatch does not process payments, integrate with stores, or guarantee
          promotions. It only connects users.
        </p>
      </div>

      <BottomNav />
    </div>
  );
};

export default About;
