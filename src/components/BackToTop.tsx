import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    setIsLaunching(true);
    
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      
      setTimeout(() => {
        setIsLaunching(false);
      }, 1000);
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      aria-label="Back to top"
      className={`fixed right-4 z-40 h-12 w-12 rounded-full shadow-strong bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 hover:scale-110 transition-all duration-300 ${
        isLaunching ? "bottom-[100vh] scale-150" : "bottom-20"
      }`}
      style={{
        transition: isLaunching ? "all 1s ease-in" : "all 0.3s ease-out",
      }}
    >
      <Rocket className={`h-6 w-6 text-white ${isLaunching ? "animate-spin" : ""}`} />
      {!isLaunching && (
        <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
        </span>
      )}
    </Button>
  );
};
