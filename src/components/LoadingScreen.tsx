import { useEffect, useState } from "react";
import { Smartphone, Heart } from "lucide-react";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [phase, setPhase] = useState<"phone" | "transform" | "heart">("phone");

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase("transform"), 800);
    const timer2 = setTimeout(() => setPhase("heart"), 1600);
    const timer3 = setTimeout(onLoadingComplete, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-[200] bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-500 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8 relative">
          {phase === "phone" && (
            <Smartphone className="w-32 h-32 text-white animate-pulse" />
          )}
          {phase === "transform" && (
            <div className="relative">
              <Smartphone className="w-32 h-32 text-white animate-spin absolute inset-0" style={{ opacity: 0.5 }} />
              <Heart className="w-32 h-32 text-white animate-ping" />
            </div>
          )}
          {phase === "heart" && (
            <Heart className="w-32 h-32 text-white animate-bounce fill-white" />
          )}
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
          Powered by Awareness, Not Algorithms 😎
        </h1>
        
        <p className="text-xl text-white/90 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          Be Smart. Stay DigiWise 💙
        </p>
        
        <div className="flex gap-2 justify-center mt-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 bg-white rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
