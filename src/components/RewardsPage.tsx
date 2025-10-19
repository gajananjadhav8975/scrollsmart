import { useEffect, useState } from "react";
import { Award, Trophy, Star, Zap, Target, Brain, Heart, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Badge {
  id: string;
  title: string;
  description: string;
  icon: typeof Award;
  unlocked: boolean;
  progress: number;
  color: string;
}

export const RewardsPage = () => {
  const [badges, setBadges] = useState<Badge[]>([
    {
      id: "screen-sensei",
      title: "Screen Sensei",
      description: "Maintained healthy balance for 7 days",
      icon: Brain,
      unlocked: false,
      progress: 0,
      color: "text-primary",
    },
    {
      id: "digital-detoxer",
      title: "Digital Detoxer",
      description: "30 days of mindful usage",
      icon: Shield,
      unlocked: false,
      progress: 0,
      color: "text-secondary",
    },
    {
      id: "calm-captain",
      title: "Calm Captain",
      description: "Completed 10 mindfulness sessions",
      icon: Heart,
      unlocked: false,
      progress: 0,
      color: "text-accent",
    },
    {
      id: "focus-master",
      title: "Focus Master",
      description: "85%+ productive usage for 14 days",
      icon: Target,
      unlocked: false,
      progress: 0,
      color: "text-warning",
    },
    {
      id: "streak-champion",
      title: "Streak Champion",
      description: "Achieved 14-day streak",
      icon: Zap,
      unlocked: false,
      progress: 0,
      color: "text-primary",
    },
    {
      id: "wellness-warrior",
      title: "Wellness Warrior",
      description: "Health score above 90 for 7 days",
      icon: Trophy,
      unlocked: false,
      progress: 0,
      color: "text-secondary",
    },
  ]);

  useEffect(() => {
    // Check badge progress from localStorage
    const streak = parseInt(localStorage.getItem("currentStreak") || "0");
    const moods = JSON.parse(localStorage.getItem("moodHistory") || "[]");

    setBadges((prev) =>
      prev.map((badge) => {
        let progress = 0;
        let unlocked = false;

        if (badge.id === "streak-champion") {
          progress = (streak / 14) * 100;
          unlocked = streak >= 14;
        } else if (badge.id === "calm-captain") {
          progress = (moods.filter((m: any) => m.mood === "great").length / 10) * 100;
          unlocked = moods.filter((m: any) => m.mood === "great").length >= 10;
        } else if (badge.id === "screen-sensei") {
          progress = (streak / 7) * 100;
          unlocked = streak >= 7;
        }

        return { ...badge, progress: Math.min(progress, 100), unlocked };
      })
    );
  }, []);

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-6 pb-20 px-4 animate-in fade-in slide-in-from-bottom duration-500">
      <Card className="border-border shadow-medium bg-gradient-to-br from-primary/10 to-secondary/10">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Your Rewards</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {unlockedCount} of {badges.length} unlocked
              </p>
            </div>
            <Trophy className="w-10 h-10 text-warning animate-pulse" />
          </div>
          <Progress value={(unlockedCount / badges.length) * 100} className="h-2" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        {badges.map((badge) => {
          const Icon = badge.icon;
          return (
            <Card
              key={badge.id}
              className={`border transition-all duration-300 hover-scale ${
                badge.unlocked
                  ? "border-primary bg-gradient-to-br from-primary/10 to-secondary/10 shadow-glow"
                  : "border-border bg-muted/30 opacity-70 grayscale"
              }`}
            >
              <CardContent className="p-4 text-center">
                <Icon
                  className={`w-12 h-12 mx-auto mb-3 ${
                    badge.unlocked ? badge.color : "text-muted-foreground"
                  } ${badge.unlocked ? "animate-in zoom-in" : ""}`}
                />
                <h3 className="text-sm font-semibold text-foreground mb-1">
                  {badge.title}
                </h3>
                <p className="text-[10px] text-muted-foreground mb-3">
                  {badge.description}
                </p>
                {!badge.unlocked && badge.progress > 0 && (
                  <>
                    <Progress value={badge.progress} className="h-1 mb-2" />
                    <p className="text-[10px] text-muted-foreground">
                      {Math.round(badge.progress)}%
                    </p>
                  </>
                )}
                {badge.unlocked && (
                  <Badge variant="default" className="text-[10px]">
                    Unlocked ✓
                  </Badge>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
