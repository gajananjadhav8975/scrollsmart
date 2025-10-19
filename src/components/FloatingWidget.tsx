import { useEffect, useState } from "react";
import { Clock, X } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export const FloatingWidget = () => {
  const [screenTime, setScreenTime] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000 / 60);
      setScreenTime(elapsed);
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 right-4 z-40 animate-in slide-in-from-right duration-500">
      <div className="bg-gradient-to-br from-primary/90 to-secondary/90 backdrop-blur-lg text-primary-foreground rounded-full px-4 py-2 shadow-elegant flex items-center gap-2 hover-scale">
        <Clock className="w-4 h-4 animate-pulse" />
        <div className="text-sm font-medium">
          <AnimatedCounter value={screenTime} suffix="m" className="font-bold" />
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="ml-1 hover:bg-white/20 rounded-full p-1 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
