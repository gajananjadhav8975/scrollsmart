import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flower2, Play, Pause, RotateCcw } from "lucide-react";

export const MindfulnessTimer = () => {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(s => s - 1);
        
        const elapsed = 30 - seconds;
        if (elapsed % 6 < 2) setBreathPhase("inhale");
        else if (elapsed % 6 < 4) setBreathPhase("hold");
        else setBreathPhase("exhale");
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);
  const handleReset = () => {
    setIsActive(false);
    setSeconds(30);
    setBreathPhase("inhale");
  };

  const getBreathText = () => {
    switch(breathPhase) {
      case "inhale": return "Breathe In...";
      case "hold": return "Hold...";
      case "exhale": return "Breathe Out...";
    }
  };

  const getBreathScale = () => {
    switch(breathPhase) {
      case "inhale": return "scale-125";
      case "hold": return "scale-125";
      case "exhale": return "scale-75";
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-secondary/5 to-background">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-strong bg-gradient-to-br from-card to-secondary/5">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Flower2 className="w-16 h-16 text-secondary animate-pulse" />
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-wellness bg-clip-text text-transparent">
              Digital Mindfulness Timer
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Take a 30-second break to reset your mind
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="relative h-64 flex items-center justify-center">
              <div 
                className={`absolute w-48 h-48 rounded-full bg-gradient-wellness transition-transform duration-2000 ease-in-out ${
                  isActive ? getBreathScale() : "scale-100"
                }`}
                style={{ opacity: 0.3 }}
              />
              <div 
                className={`absolute w-32 h-32 rounded-full bg-gradient-wellness transition-transform duration-2000 ease-in-out ${
                  isActive ? getBreathScale() : "scale-100"
                }`}
                style={{ opacity: 0.5 }}
              />
              <div className="relative z-10 text-center">
                <div className="text-6xl font-bold text-secondary mb-4">
                  {seconds}s
                </div>
                {isActive && (
                  <p className="text-2xl font-semibold text-secondary animate-pulse">
                    {getBreathText()}
                  </p>
                )}
              </div>
            </div>

            {!isActive && seconds === 30 && (
              <div className="text-center space-y-4 animate-fade-in">
                <p className="text-xl text-muted-foreground">
                  🌿 Take a deep breath. Look away from your screen.
                </p>
                <p className="text-lg text-muted-foreground font-semibold">
                  You deserve a break.
                </p>
              </div>
            )}

            {seconds === 0 && (
              <div className="text-center space-y-4 animate-fade-in p-6 bg-secondary/10 rounded-lg">
                <p className="text-2xl font-bold text-secondary">
                  ✨ Well Done! ✨
                </p>
                <p className="text-lg text-muted-foreground">
                  You've completed your mindfulness break. Feeling refreshed?
                </p>
              </div>
            )}

            <div className="flex gap-4 justify-center">
              {!isActive ? (
                <Button onClick={handleStart} size="lg" className="gap-2">
                  <Play className="w-5 h-5" />
                  Start Break
                </Button>
              ) : (
                <Button onClick={handlePause} size="lg" variant="secondary" className="gap-2">
                  <Pause className="w-5 h-5" />
                  Pause
                </Button>
              )}
              <Button onClick={handleReset} size="lg" variant="outline" className="gap-2">
                <RotateCcw className="w-5 h-5" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
