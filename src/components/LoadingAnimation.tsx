import { Smartphone } from "lucide-react";

interface LoadingAnimationProps {
  message?: string;
}

export const LoadingAnimation = ({ message = "Loading your balance zone… 🧘‍♂️" }: LoadingAnimationProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative w-24 h-24 mb-6">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
        
        {/* Animated glowing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-cyan-500 animate-spin"></div>
        
        {/* Inner phone icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Smartphone className="w-12 h-12 text-primary animate-bounce" />
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 opacity-20 blur-xl animate-pulse"></div>
      </div>
      
      <p className="text-center text-lg font-medium text-muted-foreground animate-pulse">
        {message}
      </p>
      
      <div className="flex gap-2 mt-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
};
