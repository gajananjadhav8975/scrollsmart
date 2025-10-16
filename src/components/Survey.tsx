import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ClipboardCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { AnimatedCounter } from "./AnimatedCounter";

export const Survey = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    screenTime: "",
    sleepIssues: "",
    awareness: "",
    mainApps: "",
    concerns: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    if (!formData.name || !formData.age) {
      toast.error("Please fill in all required fields");
      return;
    }

    // In a real app, this would save to backend
    console.log("Survey submitted:", formData);
    
    toast.success("Survey Submitted!", {
      description: "Thank you for contributing to our research. Your data helps us build better digital wellness tools.",
    });

    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
    });
    
    // Reset form
    setFormData({
      name: "",
      age: "",
      screenTime: "",
      sleepIssues: "",
      awareness: "",
      mainApps: "",
      concerns: "",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-4">
          <ClipboardCheck className="w-4 h-4" />
          Research Survey
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Mobile Usage Survey</h1>
        <p className="text-muted-foreground">
          Help us understand mobile phone usage patterns. Your responses are anonymous and will be used for research purposes.
        </p>
      </div>

      <Card className="border-border shadow-medium">
        <CardHeader>
          <CardTitle>Survey Form</CardTitle>
          <CardDescription>Please answer the following questions honestly</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="Your age"
                min="15"
                max="100"
                required
              />
            </div>

            {/* Screen Time */}
            <div className="space-y-3">
              <Label>Daily Screen Time</Label>
              <RadioGroup
                value={formData.screenTime}
                onValueChange={(value) => setFormData({ ...formData, screenTime: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="less-2" id="less-2" />
                  <Label htmlFor="less-2" className="font-normal cursor-pointer">Less than 2 hours</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2-5" id="2-5" />
                  <Label htmlFor="2-5" className="font-normal cursor-pointer">2-5 hours</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="5-8" id="5-8" />
                  <Label htmlFor="5-8" className="font-normal cursor-pointer">5-8 hours</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="more-8" id="more-8" />
                  <Label htmlFor="more-8" className="font-normal cursor-pointer">More than 8 hours</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Sleep Issues */}
            <div className="space-y-3">
              <Label>Do you experience sleep issues due to phone usage?</Label>
              <RadioGroup
                value={formData.sleepIssues}
                onValueChange={(value) => setFormData({ ...formData, sleepIssues: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="never" id="never" />
                  <Label htmlFor="never" className="font-normal cursor-pointer">Never</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sometimes" id="sometimes" />
                  <Label htmlFor="sometimes" className="font-normal cursor-pointer">Sometimes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="often" id="often" />
                  <Label htmlFor="often" className="font-normal cursor-pointer">Often</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="always" id="always" />
                  <Label htmlFor="always" className="font-normal cursor-pointer">Always</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Awareness */}
            <div className="space-y-3">
              <Label>Are you aware of screen time tracking features?</Label>
              <RadioGroup
                value={formData.awareness}
                onValueChange={(value) => setFormData({ ...formData, awareness: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes-use" id="yes-use" />
                  <Label htmlFor="yes-use" className="font-normal cursor-pointer">Yes, and I use them</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes-no-use" id="yes-no-use" />
                  <Label htmlFor="yes-no-use" className="font-normal cursor-pointer">Yes, but I don't use them</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="no" />
                  <Label htmlFor="no" className="font-normal cursor-pointer">No, I wasn't aware</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Main Apps */}
            <div className="space-y-2">
              <Label htmlFor="mainApps">What are your most-used apps?</Label>
              <Input
                id="mainApps"
                value={formData.mainApps}
                onChange={(e) => setFormData({ ...formData, mainApps: e.target.value })}
                placeholder="e.g., Instagram, YouTube, WhatsApp"
              />
            </div>

            {/* Concerns */}
            <div className="space-y-2">
              <Label htmlFor="concerns">Any concerns about your mobile usage?</Label>
              <Textarea
                id="concerns"
                value={formData.concerns}
                onChange={(e) => setFormData({ ...formData, concerns: e.target.value })}
                placeholder="Share your thoughts..."
                rows={4}
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              Submit Survey
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Survey Info */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              <AnimatedCounter value={100} suffix="+" />
            </div>
            <p className="text-sm text-muted-foreground">Survey Participants</p>
          </CardContent>
        </Card>
        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-secondary mb-2">15-35</div>
            <p className="text-sm text-muted-foreground">Age Range</p>
          </CardContent>
        </Card>
        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-warning mb-2">
              <AnimatedCounter value={100} suffix="%" />
            </div>
            <p className="text-sm text-muted-foreground">Anonymous</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
