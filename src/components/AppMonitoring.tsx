import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Smartphone, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNotifications } from "@/hooks/useNotifications";

interface AppLimit {
  name: string;
  icon: string;
  limit: number; // in minutes
  used: number; // in minutes
}

const defaultApps: AppLimit[] = [
  { name: "Instagram", icon: "📸", limit: 60, used: 0 },
  { name: "YouTube", icon: "▶️", limit: 60, used: 0 },
  { name: "Snapchat", icon: "👻", limit: 60, used: 0 },
  { name: "WhatsApp", icon: "💬", limit: 60, used: 0 },
  { name: "X (Twitter)", icon: "🐦", limit: 60, used: 0 },
  { name: "BGMI", icon: "🎮", limit: 60, used: 0 },
];

export const AppMonitoring = () => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [showPermission, setShowPermission] = useState(false);
  const [monitoring, setMonitoring] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const [apps, setApps] = useState<AppLimit[]>(defaultApps);
  const [totalTime, setTotalTime] = useState(0);
  const [lastReminder, setLastReminder] = useState(0);
  const { toast } = useToast();
  const { sendNotification } = useNotifications();

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem("scrollsmart_seen_welcome");
    const savedMonitoring = localStorage.getItem("scrollsmart_monitoring");
    const savedApps = localStorage.getItem("scrollsmart_apps");
    
    if (savedApps) {
      setApps(JSON.parse(savedApps));
    }
    
    if (savedMonitoring === "true") {
      setMonitoring(true);
      setShowWidget(true);
    } else if (!hasSeenWelcome) {
      setTimeout(() => setShowWelcome(true), 3000);
    }
  }, []);

  useEffect(() => {
    if (monitoring) {
      const interval = setInterval(() => {
        setTotalTime((prev) => {
          const newTime = prev + 1;
          
          // Check for 30-minute reminders
          if (newTime % 30 === 0 && newTime !== lastReminder) {
            setLastReminder(newTime);
            const message = `You've been on your phone for ${newTime} minutes. Time for a short break?`;
            toast({
              title: "Hey 👋 ScrollSmart here!",
              description: message,
              duration: 10000,
            });
            sendNotification("👋 Hey! ScrollSmart here", message);
          }
          
          return newTime;
        });

        // Simulate app usage
        setApps((prevApps) => {
          const updatedApps = prevApps.map((app) => {
            if (Math.random() > 0.7 && app.used < app.limit) {
              const newUsed = Math.min(app.used + 1, app.limit);
              
              if (newUsed === app.limit && app.used < app.limit) {
                const message = "Take a breather 😌";
                toast({
                  title: `⚠️ Limit reached on ${app.name}`,
                  description: message,
                  duration: 10000,
                });
                sendNotification(`⚠️ ${app.name} Limit Reached`, message);
              }
              
              return { ...app, used: newUsed };
            }
            return app;
          });
          
          localStorage.setItem("scrollsmart_apps", JSON.stringify(updatedApps));
          return updatedApps;
        });
      }, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [monitoring, lastReminder, toast]);

  const handleStartMonitoring = () => {
    setShowWelcome(false);
    localStorage.setItem("scrollsmart_seen_welcome", "true");
    setShowPermission(true);
  };

  const handleAllowPermission = () => {
    setShowPermission(false);
    setShowSetup(true);
  };

  const handleSetDefaultLimits = () => {
    const updatedApps = apps.map((app) => ({ ...app, limit: 60 }));
    setApps(updatedApps);
  };

  const handleStartWithLimits = () => {
    setShowSetup(false);
    setMonitoring(true);
    setShowWidget(true);
    localStorage.setItem("scrollsmart_monitoring", "true");
    localStorage.setItem("scrollsmart_apps", JSON.stringify(apps));
    
    toast({
      title: "🎉 Monitoring Active!",
      description: "ScrollSmart is now tracking your app usage",
      duration: 5000,
    });
  };

  const totalUsed = apps.reduce((sum, app) => sum + app.used, 0);
  const avgProgress = apps.length > 0 ? (totalUsed / apps.reduce((sum, app) => sum + app.limit, 0)) * 100 : 0;
  const isBalanced = avgProgress < 70;

  return (
    <>
      {/* Welcome Dialog */}
      <Dialog open={showWelcome} onOpenChange={setShowWelcome}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <Smartphone className="w-8 h-8 text-primary animate-bounce" />
              Take Charge of Your Screen Time!
            </DialogTitle>
            <DialogDescription className="text-base pt-4">
              ScrollSmart helps you track how long you spend on apps and reminds you to take healthy breaks.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <Button onClick={handleStartMonitoring} className="w-full h-12 text-lg animate-pulse">
              Start Monitoring ✨
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setShowWelcome(false);
                localStorage.setItem("scrollsmart_seen_welcome", "true");
              }}
              className="w-full"
            >
              Skip for Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Permission Dialog */}
      <Dialog open={showPermission} onOpenChange={setShowPermission}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Allow ScrollSmart to monitor app time usage?</DialogTitle>
            <DialogDescription className="pt-4">
              This helps us track your usage and remind you to take breaks for better digital wellness.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 pt-4">
            <Button onClick={handleAllowPermission} className="w-full">
              Allow
            </Button>
            <Button variant="outline" onClick={() => setShowPermission(false)} className="w-full">
              Deny
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Setup Dialog */}
      <Dialog open={showSetup} onOpenChange={setShowSetup}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Set Your App Limits</DialogTitle>
            <DialogDescription>
              Choose how many minutes per day you want to spend on each app
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 pt-4">
            <Button onClick={handleSetDefaultLimits} variant="outline" className="w-full">
              Set All to Default (60 min)
            </Button>
            
            {apps.map((app, index) => (
              <div key={app.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">
                    {app.icon} {app.name}
                  </span>
                  <span className="text-sm text-muted-foreground">{app.limit} min</span>
                </div>
                <Slider
                  value={[app.limit]}
                  onValueChange={(value) => {
                    const updatedApps = [...apps];
                    updatedApps[index] = { ...app, limit: value[0] };
                    setApps(updatedApps);
                  }}
                  min={10}
                  max={180}
                  step={10}
                  className="w-full"
                />
              </div>
            ))}
            
            <Button onClick={handleStartWithLimits} className="w-full h-12 text-lg">
              Start Monitoring 🚀
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Widget */}
      {showWidget && (
        <div className="fixed bottom-24 right-4 z-50 animate-fade-in">
          <Card 
            className="p-4 cursor-pointer hover:scale-105 transition-all shadow-strong border-2 border-primary/50 bg-card/95 backdrop-blur-lg"
            onClick={() => setShowWidget(false)}
          >
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-primary animate-pulse" />
              <div>
                <p className="text-sm font-medium">⏱️ Monitoring Active</p>
                <p className="text-xs text-muted-foreground">Tap to check progress</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Dashboard */}
      {monitoring && !showWidget && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg overflow-y-auto p-4">
          <div className="container mx-auto max-w-4xl py-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent">
                Your Progress
              </h2>
              <Button variant="ghost" onClick={() => setShowWidget(true)} className="text-lg">
                Minimize
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-8 h-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Time Today</p>
                    <p className="text-3xl font-bold">{totalTime} min</p>
                  </div>
                </div>
              </Card>

              <Card className={`p-6 ${isBalanced ? 'bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-green-500/20' : 'bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20'}`}>
                <div className="flex items-center gap-3 mb-4">
                  {isBalanced ? (
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  ) : (
                    <AlertCircle className="w-8 h-8 text-orange-600" />
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Balance Status</p>
                    <p className="text-xl font-bold">
                      {isBalanced ? "You balanced your screen time! 🌟" : "Try reducing 15 more minutes 💪"}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              {apps.map((app) => {
                const progress = (app.used / app.limit) * 100;
                const remaining = Math.max(0, app.limit - app.used);
                
                return (
                  <Card key={app.name} className="p-6 hover:shadow-medium transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{app.icon}</span>
                        <div>
                          <p className="font-bold text-lg">{app.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {remaining} min remaining
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{app.used}</p>
                        <p className="text-sm text-muted-foreground">/ {app.limit} min</p>
                      </div>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </Card>
                );
              })}
            </div>

            <Card className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10 border-primary/20 text-center">
              <p className="text-lg font-medium mb-2">💪 You're in control. Keep it balanced!</p>
              <p className="text-sm text-muted-foreground">
                {isBalanced 
                  ? "Great job maintaining healthy screen time habits!" 
                  : "Just a little more effort and you'll reach your goals!"}
              </p>
            </Card>
          </div>
        </div>
      )}
    </>
  );
};
