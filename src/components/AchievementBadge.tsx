import { useEffect, useState } from "react";
import { Award, Trophy, Star, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: typeof Award;
  unlocked: boolean;
  color: string;
}

interface AchievementBadgeProps {
  healthScore: number;
  productivePercentage: number;
}

export const AchievementBadge = ({ healthScore, productivePercentage }: AchievementBadgeProps) => {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "healthy-start",
      title: "Healthy Start",
      description: "Maintained a health score above 70",
      icon: Star,
      unlocked: false,
      color: "text-warning",
    },
    {
      id: "productive-master",
      title: "Productive Master",
      description: "70%+ productive usage",
      icon: Trophy,
      unlocked: false,
      color: "text-secondary",
    },
    {
      id: "digital-warrior",
      title: "Digital Warrior",
      description: "Health score above 85",
      icon: Award,
      unlocked: false,
      color: "text-primary",
    },
    {
      id: "focus-champion",
      title: "Focus Champion",
      description: "85%+ productive usage",
      icon: Zap,
      unlocked: false,
      color: "text-accent",
    },
  ]);

  useEffect(() => {
    setAchievements((prev) =>
      prev.map((achievement) => {
        let shouldUnlock = false;
        
        if (achievement.id === "healthy-start" && healthScore >= 70) shouldUnlock = true;
        if (achievement.id === "productive-master" && productivePercentage >= 70) shouldUnlock = true;
        if (achievement.id === "digital-warrior" && healthScore >= 85) shouldUnlock = true;
        if (achievement.id === "focus-champion" && productivePercentage >= 85) shouldUnlock = true;

        return { ...achievement, unlocked: shouldUnlock };
      })
    );
  }, [healthScore, productivePercentage]);

  return (
    <Card className="border-border shadow-medium overflow-hidden">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-warning" />
          Achievements
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.id}
                className={`p-3 rounded-lg border transition-all duration-300 ${
                  achievement.unlocked
                    ? "border-primary bg-primary/5 scale-100 animate-in fade-in zoom-in"
                    : "border-border bg-muted/30 opacity-50 grayscale"
                }`}
              >
                <Icon className={`w-6 h-6 mb-2 ${achievement.unlocked ? achievement.color : "text-muted-foreground"}`} />
                <h4 className="text-xs font-semibold text-foreground">{achievement.title}</h4>
                <p className="text-[10px] text-muted-foreground mt-1">{achievement.description}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
