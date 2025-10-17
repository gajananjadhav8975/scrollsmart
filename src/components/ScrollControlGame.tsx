import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gamepad2, Play, RotateCcw } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import confetti from "canvas-confetti";

export const ScrollControlGame = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [result, setResult] = useState<string | null>(null);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress(p => Math.min(p + speed, 100));
      }, 50);
    } else if (progress >= 100) {
      handleStop();
    }

    return () => clearInterval(interval);
  }, [isPlaying, progress, speed]);

  const handleStart = () => {
    setIsPlaying(true);
    setProgress(0);
    setResult(null);
    setSpeed(Math.random() * 1.5 + 0.5);
  };

  const handleStop = () => {
    setIsPlaying(false);
    evaluateResult();
  };

  const evaluateResult = () => {
    let message = "";
    let score = 0;

    if (progress >= 40 && progress <= 60) {
      message = "🎯 Perfect Balance! You found the sweet spot!";
      score = 100;
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else if (progress >= 30 && progress <= 70) {
      message = "👍 Great Control! Almost perfect!";
      score = 75;
    } else if (progress < 30) {
      message = "⚡ Too Quick! Try scrolling a bit more.";
      score = 40;
    } else {
      message = "📱 Too Much Scrolling! Try to stop earlier.";
      score = 30;
    }

    setResult(message);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  const getProgressColor = () => {
    if (progress >= 40 && progress <= 60) return "bg-secondary";
    if (progress >= 30 && progress <= 70) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <section className="py-20 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-strong">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Gamepad2 className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              Scroll Control Game
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Test your reflexes! Stop the bar in the balanced zone (40-60%)
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <div className="relative h-16 bg-muted rounded-lg overflow-hidden">
                <div 
                  className="absolute left-[40%] right-[40%] top-0 bottom-0 bg-secondary/20 border-x-2 border-secondary"
                />
                <div className="absolute left-[40%] top-1/2 -translate-y-1/2 text-xs text-secondary font-bold">
                  BALANCE ZONE
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Scroll Progress</span>
                  <span>{progress.toFixed(0)}%</span>
                </div>
                <Progress value={progress} className={`h-8 ${getProgressColor()}`} />
              </div>
            </div>

            {result && (
              <div className="text-center space-y-4 animate-fade-in">
                <div className="p-6 bg-primary/10 rounded-lg border-2 border-primary">
                  <p className="text-2xl font-bold mb-2">{result}</p>
                  <p className="text-lg text-muted-foreground">
                    You stopped at {progress.toFixed(0)}%
                  </p>
                </div>
                
                {highScore > 0 && (
                  <div className="text-sm text-muted-foreground">
                    🏆 High Score: {highScore}/100
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-4 justify-center">
              {!isPlaying && progress === 0 ? (
                <Button onClick={handleStart} size="lg" className="gap-2">
                  <Play className="w-5 h-5" />
                  Start Game
                </Button>
              ) : !isPlaying ? (
                <Button onClick={handleStart} size="lg" className="gap-2">
                  <RotateCcw className="w-5 h-5" />
                  Try Again
                </Button>
              ) : (
                <Button onClick={handleStop} size="lg" variant="secondary" className="gap-2 animate-pulse">
                  ✋ Stop Now!
                </Button>
              )}
            </div>

            <div className="text-center text-sm text-muted-foreground">
              💡 Tip: The goal is to find balance - not too little, not too much scrolling!
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
