import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Wind, Sparkles, Circle } from "lucide-react";
import { BreathingGame } from "./BreathingGame";
import { FocusDotsGame } from "./FocusDotsGame";
import { MemoryMatchGame } from "./MemoryMatchGame";

export const MiniGames = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const games = [
    {
      id: "breathing",
      title: "Breathing Exercise",
      description: "5 calm breaths",
      icon: Wind,
      color: "from-cyan-500/20 to-blue-500/20",
      emoji: "🫁",
    },
    {
      id: "mindful",
      title: "Mindful Moment",
      description: "Guided meditation",
      icon: Sparkles,
      color: "from-purple-500/20 to-pink-500/20",
      emoji: "🧘‍♀️",
    },
    {
      id: "focus",
      title: "Focus Dots",
      description: "Eye relaxation",
      icon: Circle,
      color: "from-green-500/20 to-emerald-500/20",
      emoji: "👁️",
    },
    {
      id: "brain",
      title: "Memory Match",
      description: "Quick puzzle",
      icon: Brain,
      color: "from-yellow-500/20 to-orange-500/20",
      emoji: "🧠",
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
              className="border-border hover-scale overflow-hidden animate-in fade-in slide-in-from-bottom cursor-pointer"
              onClick={() => setActiveGame(game.id)}
            >
              <div className={`h-2 bg-gradient-to-r ${game.color}`} />
              <CardContent className="p-4 text-center">
                <div className="text-4xl mb-2 animate-bounce-slow">{game.emoji}</div>
                <h3 className="text-sm font-semibold text-foreground mb-1">
                  {game.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {game.description}
                </p>
                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  Play Now ✨
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Game Modals */}
      {activeGame === "breathing" && <BreathingGame onClose={() => setActiveGame(null)} />}
      {activeGame === "focus" && <FocusDotsGame onClose={() => setActiveGame(null)} />}
      {activeGame === "brain" && <MemoryMatchGame onClose={() => setActiveGame(null)} />}
      
      {activeGame === "mindful" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-lg p-4">
          <Card className="max-w-md w-full border-2 border-primary shadow-strong">
            <CardContent className="p-8 text-center space-y-4">
              <Sparkles className="w-16 h-16 mx-auto text-primary animate-pulse" />
              <h3 className="text-2xl font-bold text-foreground">
                Mindful Moment 🧘‍♀️
              </h3>
              <p className="text-muted-foreground">
                Take 3 deep breaths and notice:
              </p>
              <div className="space-y-2 text-left bg-muted/50 p-4 rounded-lg">
                <p>✨ 3 things you can see</p>
                <p>👂 2 things you can hear</p>
                <p>🤲 1 thing you can touch</p>
              </div>
              <Button onClick={() => setActiveGame(null)} className="w-full mt-4">
                Done
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
