import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Shield, Clock, Pause, Play, Download, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AppLimit {
  id: string;
  name: string;
  icon: string;
  limit: number;
  strictMode: boolean;
  schedule: string[];
}

export const Restrictions = () => {
  const { toast } = useToast();
  const [paused, setPaused] = useState(false);
  const [pauseDuration, setPauseDuration] = useState(15);
  const [showBlocker, setShowBlocker] = useState(false);
  const [blockedApp, setBlockedApp] = useState("");
  const [limits, setLimits] = useState<AppLimit[]>([
    { id: "instagram", name: "Instagram", icon: "📸", limit: 60, strictMode: false, schedule: [] },
    { id: "youtube", name: "YouTube", icon: "▶️", limit: 90, strictMode: true, schedule: [] },
    { id: "snapchat", name: "Snapchat", icon: "👻", limit: 60, strictMode: false, schedule: [] },
  ]);

  const handlePauseAll = (minutes: number) => {
    setPaused(true);
    toast({
      title: `⏸️ All limits paused for ${minutes} minutes`,
      description: "You can resume monitoring anytime",
    });
    setTimeout(() => setPaused(false), minutes * 60 * 1000);
  };

  const handleTestBlock = (appName: string) => {
    setBlockedApp(appName);
    setShowBlocker(true);
  };

  const updateLimit = (id: string, newLimit: number) => {
    setLimits(limits.map(app => app.id === id ? { ...app, limit: newLimit } : app));
  };

  const toggleStrictMode = (id: string) => {
    setLimits(limits.map(app => app.id === id ? { ...app, strictMode: !app.strictMode } : app));
  };

  return (
    <div className="pb-20 px-4 pt-4 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">App Restrictions</h1>
        <p className="text-sm text-muted-foreground">Set limits and enforce blocking</p>
      </div>

      {/* Quick Actions */}
      <Card className="p-4 mb-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border-primary/20">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Shield className="w-4 h-4" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePauseAll(15)}
            disabled={paused}
          >
            <Pause className="w-4 h-4 mr-1" />
            Pause 15m
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePauseAll(30)}
            disabled={paused}
          >
            <Pause className="w-4 h-4 mr-1" />
            Pause 30m
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-1" />
            Import
          </Button>
        </div>
      </Card>

      {/* Category Limits */}
      <Card className="p-4 mb-6">
        <h3 className="font-semibold mb-3">Category Limits</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Social Media</span>
              <span className="text-sm font-medium">120 min/day</span>
            </div>
            <Slider defaultValue={[120]} min={30} max={300} step={10} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Gaming</span>
              <span className="text-sm font-medium">90 min/day</span>
            </div>
            <Slider defaultValue={[90]} min={30} max={300} step={10} />
          </div>
        </div>
      </Card>

      {/* Per-App Limits */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Per-App Limits</h2>
        {limits.map((app) => (
          <Card key={app.id} className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{app.icon}</span>
              <div className="flex-1">
                <p className="font-bold">{app.name}</p>
                <p className="text-xs text-muted-foreground">{app.limit} min daily</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleTestBlock(app.name)}
              >
                Test Block
              </Button>
            </div>

            <div className="mb-3">
              <div className="flex justify-between mb-2 text-sm">
                <span>Daily Limit</span>
                <span className="font-medium">{app.limit} min</span>
              </div>
              <Slider
                value={[app.limit]}
                onValueChange={(value) => updateLimit(app.id, value[0])}
                min={10}
                max={180}
                step={10}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Strict Mode (No Snooze)</span>
              </div>
              <Switch
                checked={app.strictMode}
                onCheckedChange={() => toggleStrictMode(app.id)}
              />
            </div>
          </Card>
        ))}
      </div>

      {/* Blocker Overlay Dialog */}
      <Dialog open={showBlocker} onOpenChange={setShowBlocker}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Time's up for {blockedApp}</DialogTitle>
            <DialogDescription>
              You've reached your daily limit. Take a healthy break!
            </DialogDescription>
          </DialogHeader>
          <div className="py-8 flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center animate-pulse">
              <Clock className="w-12 h-12 text-white" />
            </div>
            <p className="text-center text-lg font-medium">
              "Your mind is a garden. Your thoughts are the seeds."
            </p>
          </div>
          <div className="space-y-2">
            <Button className="w-full" onClick={() => setShowBlocker(false)}>
              Take a Break 🧘‍♂️
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                toast({
                  title: "⏱️ 5 minutes added",
                  description: "Use this time wisely!",
                });
                setShowBlocker(false);
              }}
            >
              Snooze 5 min
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
