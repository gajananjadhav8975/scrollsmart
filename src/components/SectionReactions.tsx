import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface SectionReactionsProps {
  sectionName: string;
}

const reactions = [
  { emoji: "😃", label: "Happy", message: "Glad you're enjoying this! Keep exploring! 🌟" },
  { emoji: "😐", label: "Neutral", message: "Want to learn more? Check out our quiz section! 📝" },
  { emoji: "😴", label: "Tired", message: "Feeling tired? Try our Digital Detox Challenge 💪" },
  { emoji: "😢", label: "Sad", message: "We're here to help! Take a mindfulness break 🌿" },
];

export const SectionReactions = ({ sectionName }: SectionReactionsProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleReaction = (emoji: string, message: string) => {
    setSelected(emoji);
    toast({
      title: `Thanks for your feedback! ${emoji}`,
      description: message,
      duration: 3000,
    });
  };

  return (
    <div className="flex justify-center gap-4 py-8 border-t border-border/50">
      <p className="text-muted-foreground mr-2 self-center">How do you feel about this section?</p>
      {reactions.map((reaction) => (
        <Button
          key={reaction.emoji}
          variant="outline"
          size="lg"
          className={`text-3xl hover:scale-125 transition-all duration-300 relative group ${
            selected === reaction.emoji ? "ring-2 ring-primary scale-110" : ""
          }`}
          onClick={() => handleReaction(reaction.emoji, reaction.message)}
        >
          {reaction.emoji}
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs bg-popover px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {reaction.label}
          </span>
          {/* Sparkle effect on hover */}
          <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
        </Button>
      ))}
    </div>
  );
};
