import { useEffect, useState } from "react";
import { Flame, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import confetti from "canvas-confetti";

export const StreakTracker = () => {
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);

  useEffect(() => {
    const savedStreak = parseInt(localStorage.getItem("currentStreak") || "0");
    const savedLongest = parseInt(localStorage.getItem("longestStreak") || "0");
    setStreak(savedStreak);
    setLongestStreak(savedLongest);
  }, []);

  const checkDailyGoal = (healthScore: number) => {
    if (healthScore >= 70) {
      const lastCheckDate = localStorage.getItem("lastStreakCheck");
      const today = new Date().toDateString();

      if (lastCheckDate !== today) {
        const newStreak = streak + 1;
        setStreak(newStreak);
        localStorage.setItem("currentStreak", newStreak.toString());
        localStorage.setItem("lastStreakCheck", today);

        if (newStreak > longestStreak) {
          setLongestStreak(newStreak);
          localStorage.setItem("longestStreak", newStreak.toString());
        }

        // Confetti on new streak day
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#7c3aed", "#06b6d4", "#facc15"],
        });
      }
    }
  };

  // Expose function to parent components
  useEffect(() => {
    (window as any).updateStreak = checkDailyGoal;
  }, [streak, longestStreak]);

  return (
    <Card className="border-border shadow-medium overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5 animate-in fade-in slide-in-from-bottom duration-500">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Flame className="w-5 h-5 text-warning animate-pulse" />
            Daily Streak
          </h3>
          <Trophy className="w-5 h-5 text-accent" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover-scale">
            <p className="text-3xl font-bold text-primary animate-in zoom-in">
              {streak}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Days</p>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover-scale">
            <p className="text-3xl font-bold text-accent animate-in zoom-in">
              {longestStreak}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Best</p>
          </div>
        </div>

        {streak >= 5 && (
          <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-warning/20 to-accent/20 border border-warning/30 animate-in fade-in slide-in-from-bottom">
            <p className="text-sm font-medium text-foreground text-center">
              🔥 {streak}-Day Balanced Streak — Keep Going!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
