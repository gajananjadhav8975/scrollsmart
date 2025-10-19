import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, X } from "lucide-react";
import confetti from "canvas-confetti";

interface MemoryMatchGameProps {
  onClose: () => void;
}

const emojis = ["🌟", "🎨", "🎵", "🌈", "🦋", "🌺", "🎭", "🎪"];

export const MemoryMatchGame = ({ onClose }: MemoryMatchGameProps) => {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    // Create pairs and shuffle
    const pairs = [...emojis.slice(0, 6), ...emojis.slice(0, 6)];
    const shuffled = pairs.sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        
        if (matched.length + 2 === cards.length) {
          setTimeout(() => {
            confetti({
              particleCount: 150,
              spread: 100,
              origin: { y: 0.6 },
              colors: ['#7c3aed', '#06b6d4', '#facc15'],
            });
          }, 300);
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
      setMoves(moves + 1);
    }
  }, [flipped, cards, matched, moves]);

  const handleCardClick = (index: number) => {
    if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(index)) {
      setFlipped([...flipped, index]);
    }
  };

  const isComplete = matched.length === cards.length && cards.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-lg p-4 overflow-y-auto">
      <Card className="max-w-lg w-full border-2 border-primary shadow-strong my-8">
        <CardContent className="p-8 relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4"
          >
            <X className="w-4 h-4" />
          </Button>

          <div className="text-center space-y-6">
            <div>
              <Brain className="w-12 h-12 mx-auto mb-3 text-primary animate-pulse" />
              <h2 className="text-2xl font-bold text-foreground">Memory Match</h2>
              <p className="text-sm text-muted-foreground">Find all the matching pairs!</p>
              <p className="text-lg font-bold text-primary mt-2">Moves: {moves}</p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-4 gap-3">
              {cards.map((card, index) => {
                const isFlipped = flipped.includes(index) || matched.includes(index);
                const isMatched = matched.includes(index);
                
                return (
                  <button
                    key={index}
                    onClick={() => handleCardClick(index)}
                    disabled={isFlipped}
                    className={`
                      aspect-square rounded-lg text-4xl flex items-center justify-center
                      transition-all duration-300 transform
                      ${isFlipped 
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 scale-105' 
                        : 'bg-gradient-to-br from-muted to-muted/50 hover:scale-110'
                      }
                      ${isMatched ? 'ring-4 ring-green-500 animate-pulse' : ''}
                      disabled:cursor-not-allowed
                    `}
                  >
                    {isFlipped ? card : "?"}
                  </button>
                );
              })}
            </div>

            {isComplete && (
              <div className="text-center animate-in zoom-in">
                <p className="text-2xl font-bold text-primary">🎉 You Won!</p>
                <p className="text-muted-foreground">Completed in {moves} moves!</p>
                <Button onClick={onClose} className="mt-4">
                  Close
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
