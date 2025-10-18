import { Button } from "@/components/ui/button";
import { Smartphone, BarChart3, ClipboardList, Lightbulb, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { InstallPrompt } from "./InstallPrompt";

type Section = "home" | "dashboard" | "survey" | "awareness";

interface NavigationProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

export const Navigation = ({ activeSection, onNavigate }: NavigationProps) => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check system preference first
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = document.documentElement.classList.contains("dark") || prefersDark;
    
    if (prefersDark && !document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.add("dark");
    }
    
    setDarkMode(isDark);
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const newDarkMode = e.matches;
      if (newDarkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      setDarkMode(newDarkMode);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
    setDarkMode(!darkMode);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-soft">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Smartphone className="w-8 h-8 text-primary animate-pulse" />
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent animate-gradient-x animate-glow-pulse">
            ScrollSmart
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <InstallPrompt />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="hover-scale"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
          <Button
            variant={activeSection === "home" ? "default" : "ghost"}
            size="sm"
            onClick={() => onNavigate("home")}
          >
            Home
          </Button>
          <Button
            variant={activeSection === "dashboard" ? "default" : "ghost"}
            size="sm"
            onClick={() => onNavigate("dashboard")}
            className="flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            Dashboard
          </Button>
          <Button
            variant={activeSection === "survey" ? "default" : "ghost"}
            size="sm"
            onClick={() => onNavigate("survey")}
            className="flex items-center gap-2"
          >
            <ClipboardList className="w-4 h-4" />
            Survey
          </Button>
          <Button
            variant={activeSection === "awareness" ? "default" : "ghost"}
            size="sm"
            onClick={() => onNavigate("awareness")}
            className="flex items-center gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            Awareness
          </Button>
        </div>
      </div>
    </nav>
  );
};
