import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, TrendingDown, Brain } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";
import { useState, useEffect } from "react";

type Section = "home" | "dashboard" | "survey" | "awareness";

interface HeroProps {
  onNavigate: (section: Section) => void;
}

export const Hero = ({ onNavigate }: HeroProps) => {
  const [currentText, setCurrentText] = useState(0);
  const headlines = ["Scroll Smart", "Stay Focused", "Live Real", "Be DigiWise"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % headlines.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-warning/5 animate-pulse" />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-4">
              AI-Powered Digital Wellness
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              <span className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-gradient-x drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]">
                  {headlines[currentText]}
                </span>
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-hero">
                Control Your Digital Life 📱✨
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Monitor your mobile usage with AI-powered insights. Break free from digital addiction 
              and build healthier smartphone habits.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button 
                size="lg" 
                className="gap-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:opacity-90 transition-all animate-bounce-slow shadow-lg shadow-purple-500/50"
                onClick={() => onNavigate("dashboard")}
              >
                Get Started <ArrowRight className="w-4 h-4" />
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-pink-400 to-cyan-400 opacity-0 hover:opacity-30 blur-xl transition-opacity"></span>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => onNavigate("survey")}
              >
                Take Survey
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why MindfulMobile?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-6 rounded-xl bg-card border border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center mb-4 group-hover:animate-pulse">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">AI-Powered Detection</h3>
              <p className="text-muted-foreground">
                Advanced machine learning algorithms classify your usage patterns and detect harmful behaviors.
              </p>
            </div>
            
            <div className="group p-6 rounded-xl bg-card border border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-gradient-wellness flex items-center justify-center mb-4 group-hover:animate-pulse">
                <TrendingDown className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Smart Alerts</h3>
              <p className="text-muted-foreground">
                Get intelligent notifications when your usage crosses healthy limits or turns non-productive.
              </p>
            </div>
            
            <div className="group p-6 rounded-xl bg-card border border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-gradient-warning flex items-center justify-center mb-4 group-hover:animate-pulse">
                <Brain className="w-6 h-6 text-warning-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Behavioral Insights</h3>
              <p className="text-muted-foreground">
                Understand your digital habits with detailed analytics and personalized recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Digital Reality</h2>
            <p className="text-muted-foreground">Based on our research survey of 100+ individuals</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-destructive/10 border border-destructive/20 hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-destructive mb-2">
                <AnimatedCounter value={65} suffix="%" />
              </div>
              <p className="text-foreground font-medium">Spend over 5 hours daily</p>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-warning/10 border border-warning/20 hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-warning mb-2">
                <AnimatedCounter value={40} suffix="%" />
              </div>
              <p className="text-foreground font-medium">Experience sleep issues</p>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-primary/10 border border-primary/20 hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-primary mb-2">
                <AnimatedCounter value={58} suffix="%" />
              </div>
              <p className="text-foreground font-medium">Unaware of screen time features</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Take Control?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands who are building healthier digital habits
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => onNavigate("dashboard")}
            className="gap-2"
          >
            Start Monitoring Now <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};
