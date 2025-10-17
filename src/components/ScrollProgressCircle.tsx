import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const ScrollProgressCircle = () => {
  const [progress, setProgress] = useState(0);
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollProgress = Math.min((window.scrollY / totalHeight) * 100, 100);
      setProgress(scrollProgress);

      if (scrollProgress >= 100 && !showDialog) {
        setShowDialog(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showDialog]);

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <>
      <div className="fixed bottom-8 left-8 z-50">
        <div className="relative w-24 h-24">
          <svg className="transform -rotate-90" width="96" height="96">
            <circle
              cx="48"
              cy="48"
              r="45"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              className="text-muted"
            />
            <circle
              cx="48"
              cy="48"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-foreground">{Math.round(progress)}%</span>
          </div>
        </div>
        <p className="text-xs text-center mt-2 text-muted-foreground">Scroll Time</p>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">
              Oops! You scrolled too far 😅
            </DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4 py-4">
            <p className="text-4xl">🛑</p>
            <p className="text-lg">You've been scrolling for a while!</p>
            <p className="text-muted-foreground">
              Maybe it's time to take a break and try our Digital Detox Challenge?
            </p>
            <Button
              onClick={() => {
                setShowDialog(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-full"
            >
              Take a Break 🌿
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
