import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BarChart3, TrendingDown, TrendingUp, Download, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const Reports = () => {
  const { toast } = useToast();

  const weeklyData = {
    totalMinutes: 2450,
    lastWeekMinutes: 2800,
    productive: 820,
    social: 1200,
    gaming: 430,
    streak: 3,
    achievements: [
      { title: "3 Days Balanced", icon: "🎯", unlocked: true },
      { title: "Under Limit Week", icon: "🏆", unlocked: false },
      { title: "Focus Master", icon: "🧠", unlocked: true },
    ],
  };

  const improvement = ((weeklyData.lastWeekMinutes - weeklyData.totalMinutes) / weeklyData.lastWeekMinutes) * 100;
  const avgPerDay = Math.floor(weeklyData.totalMinutes / 7);

  const handleExportPDF = () => {
    toast({
      title: "📄 Generating Report",
      description: "Your weekly summary is being prepared...",
    });
  };

  return (
    <div className="pb-20 px-4 pt-4 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Weekly Report</h1>
        <p className="text-sm text-muted-foreground">Your digital wellness insights</p>
      </div>

      {/* Summary Card */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground">This Week</p>
            <p className="text-4xl font-bold">
              {Math.floor(weeklyData.totalMinutes / 60)}h {weeklyData.totalMinutes % 60}m
            </p>
          </div>
          <div className="flex items-center gap-2 text-green-600">
            <TrendingDown className="w-8 h-8" />
            <span className="text-2xl font-bold">-{improvement.toFixed(0)}%</span>
          </div>
        </div>
        <Progress value={100 - improvement} className="mb-2" />
        <p className="text-sm text-muted-foreground">
          Great progress! You reduced screen time by {Math.floor((weeklyData.lastWeekMinutes - weeklyData.totalMinutes) / 60)}h compared to last week 🎉
        </p>
      </Card>

      {/* Daily Average */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Daily Average</p>
            <p className="text-3xl font-bold">{Math.floor(avgPerDay / 60)}h {avgPerDay % 60}m</p>
          </div>
          <BarChart3 className="w-10 h-10 text-primary" />
        </div>
        <p className="text-sm text-muted-foreground">
          Recommended: Under 5 hours per day
        </p>
      </Card>

      {/* Category Breakdown */}
      <Card className="p-6 mb-6">
        <h3 className="font-semibold mb-4">Category Breakdown</h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">📱 Social Media</span>
              <span className="text-sm font-medium">
                {Math.floor(weeklyData.social / 60)}h {weeklyData.social % 60}m
              </span>
            </div>
            <Progress value={(weeklyData.social / weeklyData.totalMinutes) * 100} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">💼 Productive</span>
              <span className="text-sm font-medium">
                {Math.floor(weeklyData.productive / 60)}h {weeklyData.productive % 60}m
              </span>
            </div>
            <Progress value={(weeklyData.productive / weeklyData.totalMinutes) * 100} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">🎮 Gaming</span>
              <span className="text-sm font-medium">
                {Math.floor(weeklyData.gaming / 60)}h {weeklyData.gaming % 60}m
              </span>
            </div>
            <Progress value={(weeklyData.gaming / weeklyData.totalMinutes) * 100} />
          </div>
        </div>
      </Card>

      {/* Streak */}
      <Card className="p-6 mb-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border-orange-500/20">
        <div className="flex items-center gap-3">
          <div className="text-5xl">🔥</div>
          <div>
            <p className="text-2xl font-bold">{weeklyData.streak} Day Streak</p>
            <p className="text-sm text-muted-foreground">
              You've stayed under your limits for {weeklyData.streak} days!
            </p>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <Card className="p-6 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          Achievements
        </h3>
        <div className="space-y-2">
          {weeklyData.achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border ${
                achievement.unlocked
                  ? "border-primary bg-primary/5"
                  : "border-border bg-muted/30 opacity-60"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{achievement.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{achievement.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {achievement.unlocked ? "Unlocked!" : "Keep going!"}
                  </p>
                </div>
                {achievement.unlocked && (
                  <div className="text-primary font-bold">✓</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Export Button */}
      <Button className="w-full" size="lg" onClick={handleExportPDF}>
        <Download className="w-4 h-4 mr-2" />
        Export PDF Report
      </Button>
    </div>
  );
};
