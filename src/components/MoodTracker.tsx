import { useState } from "react";
import { Smile, Meh, Frown, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import confetti from "canvas-confetti";

const moods = [
  { id: "great", label: "Great", icon: Smile, color: "text-green-500" },
  { id: "okay", label: "Okay", icon: Meh, color: "text-yellow-500" },
  { id: "struggling", label: "Struggling", icon: Frown, color: "text-red-500" },
];

export const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const { toast } = useToast();

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    
    const moodData = {
      mood: moodId,
      timestamp: new Date().toISOString(),
      date: new Date().toDateString(),
    };

    const savedMoods = JSON.parse(localStorage.getItem("moodHistory") || "[]");
    savedMoods.push(moodData);
    localStorage.setItem("moodHistory", JSON.stringify(savedMoods.slice(-30)));

    if (moodId === "great") {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#7c3aed", "#06b6d4"],
      });
    }

    toast({
      title: "Mood Logged! 💙",
      description: "Thanks for sharing how you feel today.",
    });
  };

  return (
    <Card className="border-border shadow-medium overflow-hidden animate-in fade-in slide-in-from-bottom duration-700">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-secondary" />
          <h3 className="text-lg font-semibold text-foreground">
            How are you feeling today?
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {moods.map((mood) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.id;
            return (
              <Button
                key={mood.id}
                variant={isSelected ? "default" : "outline"}
                className={`flex flex-col items-center gap-2 h-auto py-4 transition-all duration-300 hover-scale ${
                  isSelected ? "scale-105 shadow-glow" : ""
                }`}
                onClick={() => handleMoodSelect(mood.id)}
              >
                <Icon className={`w-8 h-8 ${isSelected ? "text-primary-foreground" : mood.color}`} />
                <span className="text-xs">{mood.label}</span>
              </Button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Tracking your mood helps you understand how screen time affects you.
        </p>
      </CardContent>
    </Card>
  );
};
