import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X, ChevronRight, ChevronLeft, Smartphone, Shield, TrendingUp } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding = ({ onComplete }: OnboardingProps) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: Smartphone,
      title: "Welcome to ScrollSmart!",
      description: "Take control of your digital wellness journey. Track your screen time, set healthy limits, and build better habits.",
      color: "text-primary",
    },
    {
      icon: Shield,
      title: "Grant Permissions",
      description: "To provide accurate tracking, we'll need access to your usage data. All data stays private and secure on your device.",
      color: "text-secondary",
    },
    {
      icon: TrendingUp,
      title: "Start Your Journey",
      description: "Set your goals, track your progress, and watch your digital wellness improve day by day!",
      color: "text-warning",
    },
  ];

  const currentStep = steps[step];
  const Icon = currentStep.icon;

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("onboarding_complete", "true");
      onComplete();
    }
  };

  const handleSkip = () => {
    localStorage.setItem("onboarding_complete", "true");
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-strong animate-in fade-in slide-in-from-bottom duration-500">
        <CardContent className="p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div className="text-sm text-muted-foreground">
              Step {step + 1} of {steps.length}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSkip}
              className="h-8 w-8"
              aria-label="Skip onboarding"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className={`p-4 rounded-full bg-gradient-hero ${currentStep.color}`}>
              <Icon className="h-12 w-12 text-primary-foreground" />
            </div>

            <h2 className="text-2xl font-bold text-foreground">{currentStep.title}</h2>
            <p className="text-muted-foreground">{currentStep.description}</p>
          </div>

          <div className="flex gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
                  index <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            {step > 0 && (
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 gap-2 bg-gradient-hero"
            >
              {step < steps.length - 1 ? (
                <>
                  Next <ChevronRight className="h-4 w-4" />
                </>
              ) : (
                "Get Started"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
