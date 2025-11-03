import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const TapCounterGame = () => {
  const [taps, setTaps] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [highScore, setHighScore] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (taps > highScore) {
        setHighScore(taps);
      }
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isActive, timeLeft, taps, highScore]);

  const startGame = () => {
    setTaps(0);
    setTimeLeft(10);
    setIsActive(true);
  };

  const handleTap = () => {
    if (isActive) {
      setTaps(taps + 1);
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Tap Counter 👆</h3>
      <p className="text-sm text-muted-foreground mb-4">High Score: {highScore}</p>
      
      {isActive ? (
        <>
          <div className="text-4xl font-bold text-center mb-4 text-primary">{taps}</div>
          <div className="text-lg text-center mb-4 text-muted-foreground">Time: {timeLeft}s</div>
          <button
            onClick={handleTap}
            className="w-full h-32 bg-primary hover:bg-primary/90 text-white rounded-lg text-2xl font-bold transition-transform active:scale-95"
            aria-label="Tap button"
          >
            TAP!
          </button>
        </>
      ) : (
        <>
          {taps > 0 && <div className="text-2xl font-bold text-center mb-4">Score: {taps}</div>}
          <Button onClick={startGame} className="w-full">
            {taps > 0 ? 'Play Again' : 'Start Game'}
          </Button>
        </>
      )}
    </Card>
  );
};