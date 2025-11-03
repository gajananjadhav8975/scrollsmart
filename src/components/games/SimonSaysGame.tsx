import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const colors = ["bg-red-500", "bg-blue-500", "bg-green-500", "bg-yellow-500"];

export const SimonSaysGame = () => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeColor, setActiveColor] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const startGame = () => {
    const newSeq = [Math.floor(Math.random() * 4)];
    setSequence(newSeq);
    setUserSequence([]);
    setScore(0);
    playSequence(newSeq);
  };

  const playSequence = async (seq: number[]) => {
    setIsPlaying(true);
    for (const color of seq) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveColor(color);
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveColor(null);
    }
    setIsPlaying(false);
  };

  const handleColorClick = (index: number) => {
    if (isPlaying) return;
    const newUserSeq = [...userSequence, index];
    setUserSequence(newUserSeq);

    if (newUserSeq[newUserSeq.length - 1] !== sequence[newUserSeq.length - 1]) {
      alert("Game Over! Score: " + score);
      setSequence([]);
      setUserSequence([]);
      return;
    }

    if (newUserSeq.length === sequence.length) {
      setScore(score + 1);
      const newSeq = [...sequence, Math.floor(Math.random() * 4)];
      setSequence(newSeq);
      setUserSequence([]);
      setTimeout(() => playSequence(newSeq), 1000);
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Simon Says 🎵</h3>
      <p className="text-sm text-muted-foreground mb-4">Score: {score}</p>
      {sequence.length === 0 ? (
        <Button onClick={startGame} className="w-full">Start Game</Button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {colors.map((color, i) => (
            <button
              key={i}
              onClick={() => handleColorClick(i)}
              className={`h-20 rounded-lg ${color} ${activeColor === i ? 'opacity-100 scale-110' : 'opacity-60'} transition-all`}
              disabled={isPlaying}
              aria-label={`Color button ${i + 1}`}
            />
          ))}
        </div>
      )}
    </Card>
  );
};