import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";

interface Bubble {
  id: number;
  x: number;
  y: number;
  color: string;
}

export const BubblePopGame = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newBubble: Bubble = {
        id: Date.now(),
        x: Math.random() * 80,
        y: 100,
        color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'][Math.floor(Math.random() * 4)]
      };
      setBubbles(prev => [...prev, newBubble]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setBubbles(prev => prev.map(b => ({ ...b, y: b.y - 2 })).filter(b => b.y > 0));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const popBubble = (id: number) => {
    setBubbles(prev => prev.filter(b => b.id !== id));
    setScore(score + 1);
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Bubble Pop 🫧</h3>
      <p className="text-sm text-muted-foreground mb-4">Score: {score}</p>
      <div className="relative w-full h-80 bg-gradient-to-b from-sky-100 to-sky-200 dark:from-sky-900 dark:to-sky-800 rounded-lg overflow-hidden">
        {bubbles.map(bubble => (
          <button
            key={bubble.id}
            onClick={() => popBubble(bubble.id)}
            className="absolute w-12 h-12 rounded-full shadow-lg transition-transform hover:scale-110"
            style={{
              left: `${bubble.x}%`,
              bottom: `${bubble.y}%`,
              backgroundColor: bubble.color
            }}
            aria-label="Pop bubble"
          />
        ))}
      </div>
    </Card>
  );
};