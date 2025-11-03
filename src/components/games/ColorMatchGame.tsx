import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F"];

export const ColorMatchGame = () => {
  const [targetColor, setTargetColor] = useState("");
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const generateRound = () => {
    const target = colors[Math.floor(Math.random() * colors.length)];
    const shuffled = [...colors].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!shuffled.includes(target)) shuffled[0] = target;
    setTargetColor(target);
    setOptions(shuffled.sort(() => Math.random() - 0.5));
    setIsCorrect(null);
  };

  useEffect(() => {
    generateRound();
  }, []);

  const handleChoice = (color: string) => {
    if (color === targetColor) {
      setScore(score + 1);
      setIsCorrect(true);
      setTimeout(generateRound, 1000);
    } else {
      setIsCorrect(false);
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Color Match 🎨</h3>
      <p className="text-sm text-muted-foreground mb-4">Score: {score}</p>
      <div className="w-20 h-20 mx-auto mb-6 rounded-lg" style={{ backgroundColor: targetColor }} />
      <div className="grid grid-cols-2 gap-3">
        {options.map((color, i) => (
          <button
            key={i}
            onClick={() => handleChoice(color)}
            className="w-full h-16 rounded-lg transition-transform hover:scale-105"
            style={{ backgroundColor: color }}
            aria-label={`Color option ${i + 1}`}
          />
        ))}
      </div>
      {isCorrect !== null && (
        <p className="mt-4 text-center font-medium" role="alert">
          {isCorrect ? "✅ Correct!" : "❌ Try again!"}
        </p>
      )}
    </Card>
  );
};