import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const words = ["RELAX", "PEACE", "CALM", "FOCUS", "BREATHE", "MINDFUL", "BALANCE", "HARMONY"];

export const WordScrambleGame = () => {
  const [word, setWord] = useState("");
  const [scrambled, setScrambled] = useState("");
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");

  const generateWord = () => {
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setWord(randomWord);
    setScrambled(randomWord.split('').sort(() => Math.random() - 0.5).join(''));
    setGuess("");
    setFeedback("");
  };

  useEffect(() => {
    generateWord();
  }, []);

  const handleSubmit = () => {
    if (guess.toUpperCase() === word) {
      setScore(score + 1);
      setFeedback("✅ Correct!");
      setTimeout(generateWord, 1500);
    } else {
      setFeedback("❌ Try again!");
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Word Scramble 🔤</h3>
      <p className="text-sm text-muted-foreground mb-4">Score: {score}</p>
      <div className="text-2xl font-bold text-center mb-4 tracking-wider text-primary">{scrambled}</div>
      <Input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
        placeholder="Unscramble the word..."
        className="mb-4"
        aria-label="Your guess"
      />
      <Button onClick={handleSubmit} className="w-full">Submit</Button>
      {feedback && <p className="mt-4 text-center font-medium" role="alert">{feedback}</p>}
    </Card>
  );
};