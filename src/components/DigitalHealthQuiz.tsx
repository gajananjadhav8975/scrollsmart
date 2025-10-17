import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Brain, AlertTriangle, Scale, CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import confetti from "canvas-confetti";

const questions = [
  { q: "How many hours do you spend on social media daily?", options: ["<1 hour", "1-3 hours", "3-5 hours", ">5 hours"], scores: [10, 7, 4, 0] },
  { q: "Do you check your phone first thing in the morning?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "How often do you feel anxious without your phone?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "Do you compare yourself to others on social media?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "How often do you miss sleep due to screen time?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "Can you go a full day without social media?", options: ["Easily", "Maybe", "Difficult", "Impossible"], scores: [10, 7, 4, 0] },
  { q: "Do you feel pressure to post or respond immediately?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "How often do you use phone while eating or talking?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "Do social media interactions affect your mood?", options: ["Never", "Rarely", "Often", "Always"], scores: [10, 7, 4, 0] },
  { q: "How many apps do you have notifications enabled for?", options: ["0-2", "3-5", "6-10", ">10"], scores: [10, 7, 4, 0] },
];

export const DigitalHealthQuiz = () => {
  const [answers, setAnswers] = useState<number[]>(Array(10).fill(-1));
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (questionIndex: number, optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    let total = 0;
    answers.forEach((answer, index) => {
      if (answer !== -1) {
        total += questions[index].scores[answer];
      }
    });
    return total;
  };

  const getResult = (score: number) => {
    if (score <= 40) return { 
      category: "Overuse Alert 🚨", 
      icon: AlertTriangle, 
      color: "text-destructive",
      tips: [
        "Set strict daily screen time limits",
        "Turn off all non-essential notifications",
        "Practice the 20-20-20 rule (every 20 min, look 20 feet away for 20 sec)",
        "Consider a digital detox challenge"
      ]
    };
    if (score <= 70) return { 
      category: "Needs Balance ⚖", 
      icon: Scale, 
      color: "text-warning",
      tips: [
        "Set specific times for checking social media",
        "Enable 'Do Not Disturb' during work/study",
        "Replace scrolling with a hobby",
        "Use screen time tracking features"
      ]
    };
    return { 
      category: "Healthy Use ✅", 
      icon: CheckCircle, 
      color: "text-secondary",
      tips: [
        "Keep maintaining healthy boundaries!",
        "Share your tips with friends",
        "Help others achieve digital balance",
        "Continue practicing mindful usage"
      ]
    };
  };

  const handleSubmit = () => {
    if (answers.every(a => a !== -1)) {
      setShowResult(true);
      const score = calculateScore();
      if (score > 70) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const allAnswered = answers.every(a => a !== -1);
  const score = calculateScore();
  const result = getResult(score);
  const ResultIcon = result.icon;

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-strong">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Brain className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              Your Digital Health Score
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Answer 10 questions to discover your digital wellness level
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {!showResult ? (
              <>
                <Progress value={(answers.filter(a => a !== -1).length / 10) * 100} className="h-2" />
                
                {questions.map((question, qIndex) => (
                  <div key={qIndex} className="space-y-3 p-4 rounded-lg bg-muted/30">
                    <Label className="text-lg font-semibold">
                      {qIndex + 1}. {question.q}
                    </Label>
                    <RadioGroup
                      value={answers[qIndex]?.toString()}
                      onValueChange={(value) => handleAnswer(qIndex, parseInt(value))}
                    >
                      {question.options.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center space-x-2">
                          <RadioGroupItem value={oIndex.toString()} id={`q${qIndex}-o${oIndex}`} />
                          <Label htmlFor={`q${qIndex}-o${oIndex}`} className="cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}

                <Button 
                  onClick={handleSubmit} 
                  disabled={!allAnswered}
                  className="w-full text-lg py-6"
                >
                  Get My Digital Health Score
                </Button>
              </>
            ) : (
              <div className="space-y-6 animate-fade-in">
                <div className={`text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border-2 ${result.color}`}>
                  <ResultIcon className="w-20 h-20 mx-auto mb-4" />
                  <p className="text-5xl font-bold mb-2">{score}/100</p>
                  <p className={`text-2xl font-bold ${result.color}`}>{result.category}</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Personalized Tips for You</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-primary text-xl">•</span>
                          <span className="text-lg">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Button 
                  onClick={() => { setAnswers(Array(10).fill(-1)); setShowResult(false); }}
                  variant="outline"
                  className="w-full"
                >
                  Retake Quiz
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
