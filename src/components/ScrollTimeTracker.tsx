import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Clock, TrendingDown } from "lucide-react";

export const ScrollTimeTracker = () => {
  const [hours, setHours] = useState<number>(0);
  const [showResult, setShowResult] = useState(false);

  const handleCalculate = () => {
    if (hours > 0) {
      setShowResult(true);
    }
  };

  const percentage = ((hours / 24) * 100).toFixed(1);
  
  const getComparison = () => {
    if (hours >= 6) return "That's enough time to learn an entire language course!";
    if (hours >= 4) return "That's enough time to learn guitar or read 10 pages daily!";
    if (hours >= 2) return "That's enough time to master a new skill weekly!";
    return "Great! You have plenty of time for real-world activities!";
  };

  const scrollToTips = () => {
    document.getElementById('awareness-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-strong hover:scale-[1.02] transition-transform duration-300">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Clock className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              Scroll Time Tracker
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Discover how much of your day goes into social media
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="hours" className="text-lg">
                How many hours do you spend on social media daily?
              </Label>
              <Input
                id="hours"
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={hours || ""}
                onChange={(e) => setHours(parseFloat(e.target.value) || 0)}
                className="mt-2 text-lg"
                placeholder="Enter hours (e.g., 3.5)"
              />
            </div>

            <Button 
              onClick={handleCalculate} 
              className="w-full text-lg py-6"
              disabled={hours <= 0}
            >
              Calculate Impact
            </Button>

            {showResult && hours > 0 && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-6 bg-gradient-warning rounded-lg text-white text-center">
                  <p className="text-3xl font-bold mb-2">
                    {percentage}% of your day!
                  </p>
                  <p className="text-lg">
                    That's {hours} hours out of 24 hours
                  </p>
                </div>

                <div className="p-6 bg-secondary/10 rounded-lg border-2 border-secondary">
                  <p className="text-lg text-center font-semibold">
                    💡 {getComparison()}
                  </p>
                </div>

                <Button 
                  onClick={scrollToTips}
                  className="w-full text-lg py-6 gap-2"
                  variant="secondary"
                >
                  <TrendingDown className="w-5 h-5" />
                  Start Reducing Now
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
