import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const PatternMemoryGame = () => {
  const [pattern, setPattern] = useState<number[]>([]);
  const [showing, setShowing] = useState(true);
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const generatePattern = () => {
    const newPattern = Array.from({ length: 4 + Math.floor(score / 3) }, () => Math.floor(Math.random() * 9));
    setPattern(newPattern);
    setShowing(true);
    setUserPattern([]);
    setTimeout(() => setShowing(false), 2000 + score * 200);
  };

  useEffect(() => {
    generatePattern();
  }, []);

  const handleCellClick = (index: number) => {
    if (showing) return;
    const newUserPattern = [...userPattern, index];
    setUserPattern(newUserPattern);

    if (newUserPattern.length === pattern.length) {
      if (JSON.stringify(newUserPattern) === JSON.stringify(pattern)) {
        setScore(score + 1);
        setTimeout(generatePattern, 1000);
      } else {
        alert("Game Over! Score: " + score);
        setScore(0);
        generatePattern();
      }
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Pattern Memory 🧠</h3>
      <p className="text-sm text-muted-foreground mb-4">Score: {score}</p>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 9 }).map((_, i) => (
          <button
            key={i}
            onClick={() => handleCellClick(i)}
            className={`h-16 rounded-lg transition-all ${
              showing && pattern.includes(i)
                ? 'bg-primary'
                : userPattern.includes(i)
                ? 'bg-secondary'
                : 'bg-muted'
            }`}
            disabled={showing}
            aria-label={`Grid cell ${i + 1}`}
          />
        ))}
      </div>
      {showing && <p className="mt-4 text-center text-sm text-muted-foreground">Memorize the pattern...</p>}
    </Card>
  );
};