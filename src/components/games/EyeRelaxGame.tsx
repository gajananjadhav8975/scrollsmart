import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const EyeRelaxGame = () => {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [instruction, setInstruction] = useState("Click Start to begin 20-20-20 rule");

  useEffect(() => {
    if (!isActive) return;

    const exercises = [
      { text: "Look at the center dot", x: 50, y: 50, duration: 2000 },
      { text: "Look left", x: 20, y: 50, duration: 2000 },
      { text: "Look right", x: 80, y: 50, duration: 2000 },
      { text: "Look up", x: 50, y: 20, duration: 2000 },
      { text: "Look down", x: 50, y: 80, duration: 2000 },
      { text: "Circle clockwise - follow the dot", x: 50, y: 20, duration: 500 },
      { text: "", x: 80, y: 50, duration: 500 },
      { text: "", x: 50, y: 80, duration: 500 },
      { text: "", x: 20, y: 50, duration: 500 },
      { text: "", x: 50, y: 20, duration: 500 },
      { text: "Blink rapidly for 20 seconds", x: 50, y: 50, duration: 20000 },
      { text: "Close your eyes and relax", x: 50, y: 50, duration: 3000 },
    ];

    let currentIndex = 0;

    const runExercise = () => {
      if (currentIndex < exercises.length) {
        const current = exercises[currentIndex];
        setPosition({ x: current.x, y: current.y });
        if (current.text) setInstruction(current.text);
        
        setTimeout(() => {
          currentIndex++;
          runExercise();
        }, current.duration);
      } else {
        setIsActive(false);
        setInstruction("Exercise complete! Your eyes feel refreshed 👀");
      }
    };

    runExercise();
  }, [isActive]);

  return (
    <Card className="p-8 text-center space-y-6">
      <h3 className="text-2xl font-bold">Eye Relaxation Exercise</h3>
      <p className="text-muted-foreground">Follow the dot to reduce eye strain</p>
      
      <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg">
        <div 
          className="absolute w-6 h-6 bg-primary rounded-full transition-all duration-500 ease-in-out transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${position.x}%`, top: `${position.y}%` }}
        />
      </div>
      
      <div className="text-lg font-medium h-12">{instruction}</div>
      
      <Button 
        onClick={() => setIsActive(!isActive)} 
        disabled={isActive}
        size="lg"
      >
        {isActive ? "Exercise in Progress..." : "Start Exercise"}
      </Button>
    </Card>
  );
};
