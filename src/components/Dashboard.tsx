import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Clock, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";
import { UsageChart } from "./UsageChart";
import { toast } from "sonner";

interface UsageData {
  productive: number;
  nonProductive: number;
  harmful: number;
}

export const Dashboard = () => {
  const [usageData, setUsageData] = useState<UsageData>({
    productive: 2.5,
    nonProductive: 3.2,
    harmful: 0.8,
  });
  
  const totalHours = usageData.productive + usageData.nonProductive + usageData.harmful;
  const healthScore = Math.round((usageData.productive / totalHours) * 100);

  useEffect(() => {
    // Simulate AI classification alert
    if (usageData.harmful > 0.5) {
      toast.warning("Harmful Usage Detected", {
        description: "Your usage pattern shows signs of harmful content exposure. Consider taking a break.",
      });
    }
    
    if (totalHours > 5) {
      toast.error("Usage Limit Exceeded", {
        description: `You've spent ${totalHours.toFixed(1)} hours today. Time for a digital detox!`,
      });
    }
  }, [usageData, totalHours]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Usage Dashboard</h1>
        <p className="text-muted-foreground">AI-powered insights into your mobile phone usage</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="border-border shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Screen Time</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalHours.toFixed(1)}h</div>
            <p className="text-xs text-muted-foreground mt-1">Today's usage</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Health Score</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">{healthScore}%</div>
            <Progress value={healthScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Productive Time</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">{usageData.productive}h</div>
            <p className="text-xs text-muted-foreground mt-1">Work, learning, utilities</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <AlertTriangle className="w-4 h-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">{usageData.harmful}h</div>
            <p className="text-xs text-muted-foreground mt-1">Harmful content detected</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle>Usage Breakdown</CardTitle>
            <CardDescription>AI-classified activity categories</CardDescription>
          </CardHeader>
          <CardContent>
            <UsageChart data={usageData} />
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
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
              <Progress value={(usageData.productive / totalHours) * 100} className="bg-secondary/20" />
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
              <Progress value={(usageData.nonProductive / totalHours) * 100} className="bg-warning/20" />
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
              <Progress value={(usageData.harmful / totalHours) * 100} className="bg-destructive/20" />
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
