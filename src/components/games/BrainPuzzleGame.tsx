import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

type Puzzle = {
  question: string;
  answer: number;
  options: number[];
};

export const BrainPuzzleGame = () => {
  const [score, setScore] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isActive, setIsActive] = useState(false);

  const generatePuzzle = (): Puzzle => {
    const type = Math.floor(Math.random() * 3);
    let question = "";
    let answer = 0;
    
    switch (type) {
      case 0: {
        // Math sequence
        const a = Math.floor(Math.random() * 10) + 1;
        const diff = Math.floor(Math.random() * 5) + 2;
        answer = a + diff * 3;
        question = `What comes next? ${a}, ${a + diff}, ${a + diff * 2}, ?`;
        break;
      }
      case 1: {
        // Quick math
        const a = Math.floor(Math.random() * 20) + 10;
        const b = Math.floor(Math.random() * 20) + 10;
        answer = a + b;
        question = `Quick! ${a} + ${b} = ?`;
        break;
      }
      case 2: {
        // Pattern
        const base = Math.floor(Math.random() * 5) + 2;
        answer = base * base * base;
        question = `If pattern is x², what is ${base}³?`;
        break;
      }
    }

    const options = [answer];
    while (options.length < 4) {
      const wrong = answer + Math.floor(Math.random() * 20) - 10;
      if (wrong !== answer && !options.includes(wrong) && wrong > 0) {
        options.push(wrong);
      }
    }
    options.sort(() => Math.random() - 0.5);

    return { question, answer, options };
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleWrongAnswer();
    }
  }, [isActive, timeLeft]);

  const startGame = () => {
    setIsActive(true);
    setScore(0);
    setCurrentPuzzle(generatePuzzle());
    setTimeLeft(15);
  };

  const handleAnswer = (selected: number) => {
    if (!currentPuzzle) return;

    if (selected === currentPuzzle.answer) {
      const points = Math.max(10, timeLeft * 2);
      setScore(score + points);
      toast({ title: "Correct! 🎉", description: `+${points} points` });
      setCurrentPuzzle(generatePuzzle());
      setTimeLeft(15);
    } else {
      handleWrongAnswer();
    }
  };

  const handleWrongAnswer = () => {
    toast({ title: "Time's up or wrong answer!", variant: "destructive" });
    setIsActive(false);
  };

  return (
    <Card className="p-8 text-center space-y-6">
      <h3 className="text-2xl font-bold">Brain Puzzle Challenge</h3>
      <p className="text-muted-foreground">Quick thinking and pattern recognition</p>
      
      <div className="text-3xl font-bold">Score: {score}</div>

      {!isActive ? (
        <Button onClick={startGame} size="lg">Start Challenge</Button>
      ) : currentPuzzle ? (
        <div className="space-y-6">
          <div className="text-xl font-semibold">Time: {timeLeft}s</div>
          <div className="text-2xl font-medium p-4 bg-secondary rounded-lg">
            {currentPuzzle.question}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {currentPuzzle.options.map((option, idx) => (
              <Button
                key={idx}
                onClick={() => handleAnswer(option)}
                variant="outline"
                size="lg"
                className="text-xl h-20"
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </Card>
  );
};
