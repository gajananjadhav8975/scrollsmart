import { StreakTracker } from "./StreakTracker";
import { MoodTracker } from "./MoodTracker";
import { AchievementBadge } from "./AchievementBadge";
import { UsageChart } from "./UsageChart";
import { Card, CardContent } from "./ui/card";
import { TrendingUp } from "lucide-react";

export const ProgressTab = () => {
  // Mock data for demonstration
  const healthScore = 75;
  const productivePercentage = 68;
  const usageData = {
    productive: 120,
    nonProductive: 80,
    harmful: 40,
  };

  return (
    <div className="space-y-6 pb-20 px-4 animate-in fade-in slide-in-from-bottom duration-500">
      <Card className="border-border shadow-medium bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Your Progress</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Track your digital wellness journey
          </p>
        </CardContent>
      </Card>

      <StreakTracker />
      <MoodTracker />
      <AchievementBadge healthScore={healthScore} productivePercentage={productivePercentage} />
      <UsageChart data={usageData} />
    </div>
  );
};
