import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const NumberGuessGame = () => {
  const [target, setTarget] = useState(0);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [hint, setHint] = useState("Guess a number between 1 and 100");
  const [won, setWon] = useState(false);

  const startGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setAttempts(0);
    setHint("Guess a number between 1 and 100");
    setWon(false);
  };

  useEffect(() => {
    startGame();
  }, []);

  const handleGuess = () => {
    const num = parseInt(guess);
    if (isNaN(num)) return;

    setAttempts(attempts + 1);
    if (num === target) {
      setHint(`🎉 Correct! You won in ${attempts + 1} attempts!`);
      setWon(true);
    } else if (num < target) {
      setHint("📈 Higher!");
    } else {
      setHint("📉 Lower!");
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Number Guess 🎯</h3>
      <p className="text-sm text-muted-foreground mb-2">Attempts: {attempts}</p>
      <p className="text-sm mb-4 text-center font-medium" role="status">{hint}</p>
      <Input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && !won && handleGuess()}
        placeholder="Enter your guess"
        className="mb-4"
        disabled={won}
        aria-label="Your guess"
      />
      {won ? (
        <Button onClick={startGame} className="w-full">Play Again</Button>
      ) : (
        <Button onClick={handleGuess} className="w-full">Guess</Button>
      )}
    </Card>
  );
};