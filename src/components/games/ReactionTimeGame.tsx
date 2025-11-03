import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const ReactionTimeGame = () => {
  const [state, setState] = useState<'idle' | 'waiting' | 'ready' | 'done'>('idle');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const startGame = () => {
    setState('waiting');
    const delay = Math.random() * 3000 + 1000;
    setTimeout(() => {
      setState('ready');
      startTimeRef.current = Date.now();
    }, delay);
  };

  const handleClick = () => {
    if (state === 'ready') {
      const time = Date.now() - startTimeRef.current;
      setReactionTime(time);
      if (!bestTime || time < bestTime) {
        setBestTime(time);
      }
      setState('done');
    } else if (state === 'waiting') {
      setState('idle');
      alert('Too early! Wait for green.');
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Reaction Time ⚡</h3>
      {bestTime && <p className="text-sm text-muted-foreground mb-4">Best: {bestTime}ms</p>}
      
      <div
        onClick={handleClick}
        className={`w-full h-40 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
          state === 'idle' ? 'bg-muted' :
          state === 'waiting' ? 'bg-destructive' :
          state === 'ready' ? 'bg-accent' :
          'bg-primary'
        }`}
        role="button"
        tabIndex={0}
        aria-label={state === 'ready' ? 'Click now!' : 'Wait for green'}
      >
        <span className="text-2xl font-bold text-white">
          {state === 'idle' && 'Click to Start'}
          {state === 'waiting' && 'Wait...'}
          {state === 'ready' && 'Click!'}
          {state === 'done' && `${reactionTime}ms`}
        </span>
      </div>

      {(state === 'idle' || state === 'done') && (
        <Button onClick={startGame} className="w-full mt-4">
          {state === 'idle' ? 'Start' : 'Try Again'}
        </Button>
      )}
    </Card>
  );
};