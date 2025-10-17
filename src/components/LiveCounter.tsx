import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Trophy, Heart } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export const LiveCounter = () => {
  const [quizTakers, setQuizTakers] = useState(1247);
  const [participants, setParticipants] = useState(892);
  const [stories, setStories] = useState(534);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuizTakers(prev => prev + Math.floor(Math.random() * 3));
      if (Math.random() > 0.5) setParticipants(prev => prev + 1);
      if (Math.random() > 0.7) setStories(prev => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Together We're Building a Healthier Digital World
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands making positive changes every day
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:scale-105 transition-transform duration-300 shadow-medium">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Users className="w-12 h-12 text-primary" />
                </div>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter value={quizTakers} />
                </div>
                <p className="text-lg text-muted-foreground">Quiz Takers</p>
                <div className="flex items-center justify-center gap-2 mt-2 text-sm text-green-600">
                  <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                  Live
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-transform duration-300 shadow-medium">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-secondary/10 rounded-full">
                  <Trophy className="w-12 h-12 text-secondary" />
                </div>
              </div>
              <div>
                <div className="text-5xl font-bold text-secondary mb-2">
                  <AnimatedCounter value={participants} />
                </div>
                <p className="text-lg text-muted-foreground">Challenge Participants</p>
                <div className="flex items-center justify-center gap-2 mt-2 text-sm text-green-600">
                  <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                  Live
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-transform duration-300 shadow-medium">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-warning/10 rounded-full">
                  <Heart className="w-12 h-12 text-warning" />
                </div>
              </div>
              <div>
                <div className="text-5xl font-bold text-warning mb-2">
                  <AnimatedCounter value={stories} />
                </div>
                <p className="text-lg text-muted-foreground">Success Stories</p>
                <div className="flex items-center justify-center gap-2 mt-2 text-sm text-green-600">
                  <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                  Live
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            🌟 Every person who joins brings us closer to a healthier digital future
          </p>
        </div>
      </div>
    </section>
  );
};
