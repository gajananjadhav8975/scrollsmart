import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const MindfulWalkGame = () => {
  const [step, setStep] = useState(0);
  const [isWalking, setIsWalking] = useState(false);

  const mindfulSteps = [
    { title: "Ground Yourself", text: "Feel your feet touching the ground. Notice the sensation.", icon: "🦶" },
    { title: "Breathe Naturally", text: "Observe your breath without changing it. In and out.", icon: "🌬️" },
    { title: "Notice Sounds", text: "What sounds can you hear? Near and far.", icon: "👂" },
    { title: "Feel the Air", text: "Notice the temperature and movement of air on your skin.", icon: "🍃" },
    { title: "Observe Thoughts", text: "Let thoughts come and go like clouds in the sky.", icon: "☁️" },
    { title: "Body Scan", text: "Scan from head to toe. Release any tension you find.", icon: "✨" },
    { title: "Gratitude", text: "Think of three things you're grateful for right now.", icon: "🙏" },
    { title: "Return Gently", text: "Take a deep breath and return to the present moment.", icon: "🧘" },
  ];

  const handleNext = () => {
    if (step < mindfulSteps.length - 1) {
      setStep(step + 1);
    } else {
      setIsWalking(false);
      setStep(0);
    }
  };

  const handleStart = () => {
    setIsWalking(true);
    setStep(0);
  };

  const currentStep = mindfulSteps[step];

  return (
    <Card className="p-8 text-center space-y-6">
      <h3 className="text-2xl font-bold">Mindful Walking Meditation</h3>
      <p className="text-muted-foreground">A guided journey to calm your mind</p>
      
      {!isWalking ? (
        <div className="space-y-4">
          <div className="text-6xl">🚶</div>
          <p>Take a mindful walk through 8 peaceful steps</p>
          <Button onClick={handleStart} size="lg">Begin Walking</Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-8xl">{currentStep.icon}</div>
          <div className="space-y-2">
            <h4 className="text-2xl font-semibold">{currentStep.title}</h4>
            <p className="text-lg text-muted-foreground">{currentStep.text}</p>
          </div>
          <div className="flex justify-center gap-2">
            {mindfulSteps.map((_, idx) => (
              <div
                key={idx}
                className={`w-3 h-3 rounded-full ${idx === step ? 'bg-primary' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <Button onClick={handleNext} size="lg">
            {step < mindfulSteps.length - 1 ? "Next Step" : "Complete Journey"}
          </Button>
        </div>
      )}
    </Card>
  );
};
