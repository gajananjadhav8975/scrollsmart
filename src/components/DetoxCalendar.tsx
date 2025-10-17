import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const motivationalQuotes = [
  "You're building stronger habits! 💪",
  "Every detox day makes you stronger! 🌟",
  "Your mind will thank you! 🧠",
  "Real life is waiting for you! 🌍",
  "Freedom feels amazing! 🦋",
  "You're in control! 🎯",
  "Progress over perfection! ✨",
];

export const DetoxCalendar = () => {
  const [selectedDays, setSelectedDays] = useState<Set<string>>(new Set());
  const daysInMonth = 30;

  const toggleDay = (day: number) => {
    const dayKey = `day-${day}`;
    const newSelected = new Set(selectedDays);
    
    if (newSelected.has(dayKey)) {
      newSelected.delete(dayKey);
      toast({
        title: "Day Unchecked",
        description: "Keep trying! Every effort counts.",
      });
    } else {
      newSelected.add(dayKey);
      const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
      toast({
        title: "Day Completed! 🎉",
        description: randomQuote,
      });
    }
    
    setSelectedDays(newSelected);
  };

  const progress = (selectedDays.size / daysInMonth) * 100;

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto max-w-6xl">
        <Card className="shadow-strong">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CalendarIcon className="w-16 h-16 text-secondary animate-pulse" />
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-wellness bg-clip-text text-transparent">
              Digital Detox Calendar
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Challenge yourself to stay off social media. Track your progress!
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold text-secondary">
                {selectedDays.size} / {daysInMonth} Days Completed
              </p>
              <div className="w-full bg-muted rounded-full h-4">
                <div 
                  className="bg-gradient-wellness h-4 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                {progress.toFixed(0)}% of your monthly goal
              </p>
            </div>

            <div className="grid grid-cols-7 gap-3">
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                const dayKey = `day-${day}`;
                const isSelected = selectedDays.has(dayKey);
                
                return (
                  <Button
                    key={day}
                    variant={isSelected ? "default" : "outline"}
                    className={`h-16 relative ${
                      isSelected 
                        ? "bg-gradient-wellness text-white hover:opacity-90" 
                        : "hover:border-secondary"
                    }`}
                    onClick={() => toggleDay(day)}
                  >
                    <span className="text-lg font-bold">{day}</span>
                    {isSelected && (
                      <Check className="absolute top-1 right-1 w-4 h-4" />
                    )}
                  </Button>
                );
              })}
            </div>

            {selectedDays.size > 0 && (
              <div className="text-center p-6 bg-secondary/10 rounded-lg border-2 border-secondary animate-fade-in">
                <p className="text-xl font-bold text-secondary mb-2">
                  🌟 Amazing Progress! 🌟
                </p>
                <p className="text-muted-foreground">
                  You've completed {selectedDays.size} detox day{selectedDays.size !== 1 ? 's' : ''}. Keep it up!
                </p>
              </div>
            )}

            <div className="text-center text-sm text-muted-foreground">
              💡 Click on any day to mark it as a social media-free day
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
