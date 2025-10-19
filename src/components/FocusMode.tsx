import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Focus, Moon, Clock, Play, Square } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const FocusMode = () => {
  const { toast } = useToast();
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
  const [focusSession, setFocusSession] = useState<number | null>(null);
  const [sessionDuration, setSessionDuration] = useState(25);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const startFocusSession = () => {
    setFocusSession(sessionDuration);
    setTimeRemaining(sessionDuration * 60);
    toast({
      title: "🧘 Focus Mode Started",
      description: `Deep Work session for ${sessionDuration} minutes`,
    });

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setFocusSession(null);
          toast({
            title: "✅ Focus Session Complete!",
            description: "Great work! Time for a break.",
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopFocusSession = () => {
    setFocusSession(null);
    setTimeRemaining(0);
    toast({
      title: "Focus Session Ended",
      description: "Session stopped manually",
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="pb-20 px-4 pt-4 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Focus & Schedules</h1>
        <p className="text-sm text-muted-foreground">Deep work sessions and quiet hours</p>
      </div>

      {/* Active Focus Session */}
      {focusSession && (
        <Card className="p-8 mb-6 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-primary/30">
          <div className="text-center">
            <Focus className="w-16 h-16 mx-auto mb-4 text-primary animate-pulse" />
            <h2 className="text-5xl font-bold mb-2">{formatTime(timeRemaining)}</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Focus Mode Active • All distractions blocked
            </p>
            <Button
              variant="destructive"
              size="lg"
              onClick={stopFocusSession}
              className="w-full"
            >
              <Square className="w-4 h-4 mr-2" />
              End Session
            </Button>
          </div>
        </Card>
      )}

      {/* Deep Work Sessions */}
      {!focusSession && (
        <Card className="p-6 mb-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Focus className="w-5 h-5 text-primary" />
            Deep Work Session
          </h3>
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm">Session Duration</span>
              <span className="text-sm font-medium">{sessionDuration} minutes</span>
            </div>
            <Slider
              value={[sessionDuration]}
              onValueChange={(value) => setSessionDuration(value[0])}
              min={5}
              max={90}
              step={5}
            />
          </div>
          <Button
            onClick={startFocusSession}
            className="w-full"
            size="lg"
          >
            <Play className="w-4 h-4 mr-2" />
            Start Focus Session
          </Button>
          <p className="text-xs text-center text-muted-foreground mt-3">
            All notifications will be silenced during this session
          </p>
        </Card>
      )}

      {/* Quiet Hours */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Moon className="w-5 h-5 text-primary" />
            <div>
              <h3 className="font-semibold">Quiet Hours</h3>
              <p className="text-xs text-muted-foreground">9 PM - 7 AM</p>
            </div>
          </div>
          <Switch
            checked={quietHoursEnabled}
            onCheckedChange={setQuietHoursEnabled}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Automatically silence notifications and enable gentle blocking during nighttime
        </p>
      </Card>

      {/* Focus Scenes */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Focus Scenes</h2>
        <Card className="p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">🌊 Ocean Waves</p>
              <p className="text-xs text-muted-foreground">Calm ambient sounds</p>
            </div>
            <Button size="sm" variant="outline">
              Play
            </Button>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">🌲 Forest Breeze</p>
              <p className="text-xs text-muted-foreground">Nature sounds</p>
            </div>
            <Button size="sm" variant="outline">
              Play
            </Button>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">🌌 Cosmic Nebula</p>
              <p className="text-xs text-muted-foreground">Space ambience</p>
            </div>
            <Button size="sm" variant="outline">
              Play
            </Button>
          </div>
        </Card>
      </div>

      {/* Next Scheduled */}
      <Card className="mt-6 p-4 bg-muted/50">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium">Next Focus Window</p>
            <p className="text-xs text-muted-foreground">Tonight at 9:00 PM (Quiet Hours)</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
