import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wind, X } from "lucide-react";
import confetti from "canvas-confetti";

interface BreathingGameProps {
  onClose: () => void;
}

export const BreathingGame = ({ onClose }: BreathingGameProps) => {
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);
  const [cycle, setCycle] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          // Move to next phase
          if (phase === "inhale") {
            setPhase("hold");
            return 4;
          } else if (phase === "hold") {
            setPhase("exhale");
            return 4;
          } else {
            // Completed one cycle
            const newCycle = cycle + 1;
            setCycle(newCycle);
            
            if (newCycle >= 5) {
              // Completed 5 cycles
              confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#06b6d4', '#10b981', '#7c3aed'],
              });
              setIsActive(false);
              setTimeout(onClose, 2000);
              return prev;
            }
            
            setPhase("inhale");
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, count, cycle, isActive, onClose]);

  const getCircleScale = () => {
    if (phase === "inhale") return "scale-150";
    if (phase === "hold") return "scale-150";
    return "scale-100";
  };

  const getGradient = () => {
    if (phase === "inhale") return "from-cyan-500 to-blue-500";
    if (phase === "hold") return "from-purple-500 to-pink-500";
    return "from-green-500 to-emerald-500";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-lg p-4">
      <Card className="max-w-md w-full border-2 border-primary shadow-strong">
        <CardContent className="p-8 relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4"
          >
            <X className="w-4 h-4" />
          </Button>

          <div className="text-center space-y-8">
            <div>
              <Wind className="w-12 h-12 mx-auto mb-3 text-primary animate-pulse" />
              <h2 className="text-2xl font-bold text-foreground">Breathing Exercise</h2>
              <p className="text-sm text-muted-foreground">Cycle {cycle + 1} of 5</p>
            </div>

            {/* Animated Circle */}
            <div className="relative h-64 flex items-center justify-center">
              <div 
                className={`absolute w-32 h-32 rounded-full bg-gradient-to-br ${getGradient()} 
                  transition-all duration-[4000ms] ease-in-out ${getCircleScale()} opacity-50 blur-xl`}
              />
              <div 
                className={`absolute w-32 h-32 rounded-full bg-gradient-to-br ${getGradient()} 
                  transition-all duration-[4000ms] ease-in-out ${getCircleScale()}`}
              />
              <div className="absolute text-center">
                <div className="text-6xl font-bold text-white drop-shadow-lg">
                  {count}
                </div>
                <div className="text-xl font-semibold text-white drop-shadow-lg mt-2 capitalize">
                  {phase}
                </div>
              </div>
            </div>

            {!isActive && (
              <div className="text-center animate-in zoom-in">
                <p className="text-2xl font-bold text-primary">🎉 Complete!</p>
                <p className="text-muted-foreground">Great job! You're more relaxed now.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
