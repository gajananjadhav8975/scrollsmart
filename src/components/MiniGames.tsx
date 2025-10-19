import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Wind, Sparkles, Circle } from "lucide-react";
import confetti from "canvas-confetti";

export const MiniGames = () => {
  const [breathCount, setBreathCount] = useState(0);
  const [memoryCards, setMemoryCards] = useState<string[]>([]);
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const startBreathingExercise = () => {
    setActiveGame("breathing");
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setBreathCount(count);
      if (count >= 5) {
        clearInterval(interval);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
        setTimeout(() => setActiveGame(null), 2000);
      }
    }, 4000); // 4 seconds per breath cycle
  };

  const games = [
    {
      id: "breathing",
      title: "Breathing Exercise",
      description: "5 calm breaths",
      icon: Wind,
      color: "from-cyan-500/20 to-blue-500/20",
      action: startBreathingExercise,
    },
    {
      id: "mindful",
      title: "Mindful Moment",
      description: "30-second pause",
      icon: Sparkles,
      color: "from-purple-500/20 to-pink-500/20",
      action: () => alert("Take 3 deep breaths and notice 3 things around you 🧘‍♀️"),
    },
    {
      id: "focus",
      title: "Focus Dots",
      description: "Eye relaxation",
      icon: Circle,
      color: "from-green-500/20 to-emerald-500/20",
      action: () => alert("Follow the dot with your eyes for 20 seconds 👀"),
    },
    {
      id: "brain",
      title: "Memory Match",
      description: "Quick puzzle",
      icon: Brain,
      color: "from-yellow-500/20 to-orange-500/20",
      action: () => alert("Coming soon: Memory card game! 🎮"),
    },
  ];

  return (
    <div className="space-y-6 pb-20 px-4 animate-in fade-in slide-in-from-bottom duration-500">
      <Card className="border-border shadow-medium bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">Mini Relaxation Games</h2>
          <p className="text-sm text-muted-foreground">
            Take a mindful break with these quick exercises
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        {games.map((game) => {
          const Icon = game.icon;
          return (
            <Card
              key={game.id}
              className="border-border hover-scale overflow-hidden animate-in fade-in slide-in-from-bottom"
            >
              <div className={`h-2 bg-gradient-to-r ${game.color}`} />
              <CardContent className="p-4 text-center">
                <Icon className="w-10 h-10 mx-auto mb-3 text-primary" />
                <h3 className="text-sm font-semibold text-foreground mb-1">
                  {game.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {game.description}
                </p>
                <Button
                  size="sm"
                  onClick={game.action}
                  disabled={activeGame === game.id}
                  className="w-full"
                >
                  {activeGame === game.id ? "In Progress..." : "Start"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {activeGame === "breathing" && (
        <Card className="border-primary shadow-glow animate-in fade-in zoom-in">
          <CardContent className="p-8 text-center">
            <Wind className="w-16 h-16 mx-auto mb-4 text-primary animate-pulse" />
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Breathe In... Breathe Out...
            </h3>
            <p className="text-4xl font-bold text-primary animate-in zoom-in">
              {breathCount} / 5
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Follow the rhythm and relax 🧘‍♀️
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
