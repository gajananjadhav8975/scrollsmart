import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Circle, X } from "lucide-react";
import confetti from "canvas-confetti";

interface FocusDotsGameProps {
  onClose: () => void;
}

export const FocusDotsGame = ({ onClose }: FocusDotsGameProps) => {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [timeLeft, setTimeLeft] = useState(20);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive) return;

    const moveInterval = setInterval(() => {
      setPosition({
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
      });
    }, 2000);

    const timeInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#10b981', '#06b6d4'],
          });
          setTimeout(onClose, 2000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(moveInterval);
      clearInterval(timeInterval);
    };
  }, [isActive, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-lg p-4">
      <Card className="max-w-2xl w-full border-2 border-primary shadow-strong">
        <CardContent className="p-8 relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4 z-10"
          >
            <X className="w-4 h-4" />
          </Button>

          <div className="text-center space-y-6">
            <div>
              <Circle className="w-12 h-12 mx-auto mb-3 text-primary animate-pulse" />
              <h2 className="text-2xl font-bold text-foreground">Follow the Dot</h2>
              <p className="text-sm text-muted-foreground">Track the moving dot with your eyes</p>
              <p className="text-lg font-bold text-primary mt-2">{timeLeft}s remaining</p>
            </div>

            {/* Moving Dot Area */}
            <div className="relative w-full h-96 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-cyan-500/5 rounded-lg border-2 border-border overflow-hidden">
              <div
                className="absolute w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 shadow-strong transition-all duration-[2000ms] ease-in-out"
                style={{
                  left: `${position.x}%`,
                  top: `${position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            </div>

            {!isActive && (
              <div className="text-center animate-in zoom-in">
                <p className="text-2xl font-bold text-primary">👁️ Perfect!</p>
                <p className="text-muted-foreground">Your eyes are now relaxed!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
