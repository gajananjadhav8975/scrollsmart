import { useEffect, useState } from "react";
import { Smartphone, Heart } from "lucide-react";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [phase, setPhase] = useState<"phone" | "transform" | "heart">("phone");

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase("transform"), 1000);
    const timer2 = setTimeout(() => setPhase("heart"), 1800);
    const timer3 = setTimeout(onLoadingComplete, 3200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-500 animate-gradient-x"></div>
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-4">
          {/* Logo container with glow */}
          <div className="mb-8 relative inline-block">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-2xl animate-pulse"></div>
            <div className="relative bg-white/10 backdrop-blur-lg rounded-full p-8 border-2 border-white/30">
              {phase === "phone" && (
                <Smartphone className="w-32 h-32 text-white animate-pulse" />
              )}
              {phase === "transform" && (
                <div className="relative">
                  <Smartphone className="w-32 h-32 text-white animate-spin absolute inset-0" style={{ opacity: 0.3 }} />
                  <Heart className="w-32 h-32 text-white animate-ping" />
                </div>
              )}
              {phase === "heart" && (
                <Heart className="w-32 h-32 text-white animate-bounce fill-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
              )}
            </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 animate-fade-in drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
              ScrollSmart
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 font-medium animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Smarter Screen Time Starts Here 💙
            </p>
            
            <p className="text-lg text-white/80 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              Powered by Awareness, Not Algorithms 😎
            </p>
          </div>
          
          <div className="flex gap-2 justify-center mt-8">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white rounded-full animate-bounce drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Slide-up transition trail */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent opacity-0 animate-fade-in"
        style={{ animationDelay: "2.8s", animationDuration: "0.4s", animationFillMode: "forwards" }}
      ></div>
    </div>
  );
};
