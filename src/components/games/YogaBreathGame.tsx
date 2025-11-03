import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const YogaBreathGame = () => {
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "rest">("rest");
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (phase === "inhale" && prev >= 4) {
          setPhase("hold");
          return 0;
        } else if (phase === "hold" && prev >= 4) {
          setPhase("exhale");
          return 0;
        } else if (phase === "exhale" && prev >= 4) {
          setPhase("rest");
          setCycles((c) => c + 1);
          return 0;
        } else if (phase === "rest" && prev >= 2) {
          setPhase("inhale");
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const startExercise = () => {
    setIsActive(true);
    setPhase("inhale");
    setCount(0);
    setCycles(0);
  };

  const stopExercise = () => {
    setIsActive(false);
    setPhase("rest");
    setCount(0);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale": return "bg-blue-500";
      case "hold": return "bg-yellow-500";
      case "exhale": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <Card className="p-8 text-center space-y-6">
      <h3 className="text-2xl font-bold">Box Breathing Yoga</h3>
      <p className="text-muted-foreground">4-4-4-4 breathing pattern for calm</p>
      
      <div className="flex flex-col items-center space-y-4">
        <div className={`w-48 h-48 rounded-full ${getPhaseColor()} flex items-center justify-center transition-all duration-1000 ${isActive ? 'scale-110' : 'scale-100'}`}>
          <div className="text-white text-center">
            <div className="text-3xl font-bold capitalize">{phase}</div>
            <div className="text-5xl font-bold">{phase !== "rest" ? count : ""}</div>
          </div>
        </div>
        
        <div className="text-xl">Completed Cycles: {cycles}</div>
        
        <div className="flex gap-4">
          {!isActive ? (
            <Button onClick={startExercise} size="lg">Start Breathing</Button>
          ) : (
            <Button onClick={stopExercise} variant="destructive" size="lg">Stop</Button>
          )}
        </div>
      </div>
    </Card>
  );
};
