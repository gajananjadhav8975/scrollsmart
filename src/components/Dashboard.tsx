import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone, Clock, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";
import { UsageChart } from "./UsageChart";
import { toast } from "sonner";
import { UserData } from "@/pages/Index";
import confetti from "canvas-confetti";
import { AnimatedCounter } from "./AnimatedCounter";
import { AchievementBadge } from "./AchievementBadge";

interface DashboardProps {
  userData: UserData | null;
  onUserDataUpdate: (data: UserData) => void;
}

export const Dashboard = ({ userData, onUserDataUpdate }: DashboardProps) => {
  const [isInputMode, setIsInputMode] = useState(!userData);
  const [screenTime, setScreenTime] = useState("");
  const [productiveTime, setProductiveTime] = useState("");
  const [nonProductiveTime, setNonProductiveTime] = useState("");
  const [harmfulTime, setHarmfulTime] = useState("");
  
  // Use user data if available, otherwise show simulated data
  const totalHours = userData?.screenTime ?? 6.5;
  const productive = userData?.productiveTime ?? 2.5;
  const nonProductive = userData?.nonProductiveTime ?? 3.2;
  const harmful = userData?.harmfulTime ?? 0.8;
  
  const healthScore = Math.round((productive / totalHours) * 100);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4F8FE8', '#2D9D78', '#F59E0B'],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const screen = parseFloat(screenTime);
    const prod = parseFloat(productiveTime);
    const nonProd = parseFloat(nonProductiveTime);
    const harm = parseFloat(harmfulTime);

    if (screen <= 0 || prod < 0 || nonProd < 0 || harm < 0) {
      toast.error("Invalid Input", {
        description: "Please enter valid positive numbers",
      });
      return;
    }

    if (Math.abs((prod + nonProd + harm) - screen) > 0.1) {
      toast.error("Time Mismatch", {
        description: "Productive + Non-Productive + Harmful must equal Total Screen Time",
      });
      return;
    }

    onUserDataUpdate({
      screenTime: screen,
      productiveTime: prod,
      nonProductiveTime: nonProd,
      harmfulTime: harm,
    });
    setIsInputMode(false);
    
    toast.success("Data Updated!", {
      description: "Your dashboard has been updated with your screen time data.",
    });
    
    // Trigger confetti if good health score
    const healthScore = 100 - ((harm / screen) * 100);
    if (healthScore >= 75) {
      setTimeout(triggerConfetti, 500);
    }
  };

  useEffect(() => {
    if (!isInputMode && userData) {
      // Simulate AI classification alert
      if (harmful > 0.5) {
        toast.warning("Harmful Usage Detected", {
          description: "Your usage pattern shows signs of harmful content exposure. Consider taking a break.",
        });
      }
      
      if (totalHours > 5) {
        toast.error("Usage Limit Exceeded", {
          description: `You've spent ${totalHours.toFixed(1)} hours today. Time for a digital detox!`,
        });
      }
    }
  }, [isInputMode, userData, totalHours, harmful]);

  if (isInputMode) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="border-border shadow-medium">
          <CardHeader>
            <CardTitle>Enter Your Screen Time Data</CardTitle>
            <CardDescription>
              Input your daily mobile usage to get personalized AI insights
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="screenTime">Total Screen Time (hours)</Label>
                <Input
                  id="screenTime"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 6.5"
                  value={screenTime}
                  onChange={(e) => setScreenTime(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="productiveTime">Productive Time (hours)</Label>
                <Input
                  id="productiveTime"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 2.5"
                  value={productiveTime}
                  onChange={(e) => setProductiveTime(e.target.value)}
                  required
                />
                <p className="text-sm text-muted-foreground">Work, study, learning apps</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nonProductiveTime">Non-Productive Time (hours)</Label>
                <Input
                  id="nonProductiveTime"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 3.0"
                  value={nonProductiveTime}
                  onChange={(e) => setNonProductiveTime(e.target.value)}
                  required
                />
                <p className="text-sm text-muted-foreground">Social media, games, entertainment</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="harmfulTime">Harmful Time (hours)</Label>
                <Input
                  id="harmfulTime"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 1.0"
                  value={harmfulTime}
                  onChange={(e) => setHarmfulTime(e.target.value)}
                  required
                />
                <p className="text-sm text-muted-foreground">Late night usage, addictive patterns</p>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Generate Dashboard
              </Button>
              
              {userData && (
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full" 
                  onClick={() => setIsInputMode(false)}
                >
                  Cancel
                </Button>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Usage Dashboard</h1>
          <p className="text-muted-foreground">AI-powered insights into your mobile phone usage</p>
        </div>
        <Button variant="outline" onClick={() => setIsInputMode(true)}>
          Update Data
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Screen Time</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              <AnimatedCounter value={totalHours} suffix="h" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Today's usage</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Health Score</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">
              <AnimatedCounter value={healthScore} suffix="%" />
            </div>
            <Progress value={healthScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Productive Time</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">
              <AnimatedCounter value={productive} suffix="h" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Work, learning, utilities</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <AlertTriangle className="w-4 h-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">
              <AnimatedCounter value={harmful} suffix="h" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Harmful content detected</p>
          </CardContent>
        </Card>
      </div>

      {/* Achievement Badges */}
      <div className="mb-8">
        <AchievementBadge 
          healthScore={healthScore} 
          productivePercentage={(productive / totalHours) * 100}
        />
      </div>

      {/* Charts and Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-border shadow-soft hover:shadow-strong transition-all duration-300">
          <CardHeader>
            <CardTitle>Usage Breakdown</CardTitle>
            <CardDescription>AI-classified activity categories</CardDescription>
          </CardHeader>
          <CardContent>
            <UsageChart data={{
              productive,
              nonProductive,
              harmful
            }} />
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-strong transition-all duration-300">
          <CardHeader>
            <CardTitle>AI Classification Results</CardTitle>
            <CardDescription>Real-time analysis of your usage patterns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary"></div>
                  <span className="text-sm font-medium">Productive Apps</span>
                </div>
                <Badge variant="secondary">Healthy</Badge>
              </div>
              <Progress value={(productive / totalHours) * 100} className="bg-secondary/20" />
              <p className="text-xs text-muted-foreground">Work tools, educational content, utilities</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning"></div>
                  <span className="text-sm font-medium">Non-Productive Apps</span>
                </div>
                <Badge variant="outline" className="border-warning text-warning">Moderate</Badge>
              </div>
              <Progress value={(nonProductive / totalHours) * 100} className="bg-warning/20" />
              <p className="text-xs text-muted-foreground">Social media, entertainment, casual browsing</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <span className="text-sm font-medium">Harmful Content</span>
                </div>
                <Badge variant="destructive">Alert</Badge>
              </div>
              <Progress value={(harmful / totalHours) * 100} className="bg-destructive/20" />
              <p className="text-xs text-muted-foreground">Addictive patterns, late-night usage, excessive gaming</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="mt-6 border-border shadow-soft bg-gradient-wellness text-secondary-foreground">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>• Consider setting app time limits for social media applications</p>
          <p>• Your productive time peaks between 9 AM - 12 PM. Schedule important tasks then.</p>
          <p>• Take regular breaks every 90 minutes to reduce screen fatigue</p>
          <p>• Enable Digital Wellbeing features on your device</p>
        </CardContent>
      </Card>
    </div>
  );
};