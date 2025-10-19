import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Palette, Volume2, Quote, Target, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Preferences {
  theme: "light" | "dark" | "gradient" | "focus";
  sound: "bell" | "water" | "ping" | "silent";
  quotesEnabled: boolean;
  quotesInterval: "hourly" | "daily";
  dailyScreenTimeCap: number;
}

const defaultPrefs: Preferences = {
  theme: "gradient",
  sound: "bell",
  quotesEnabled: true,
  quotesInterval: "daily",
  dailyScreenTimeCap: 360,
};

export const Customization = () => {
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<Preferences>(defaultPrefs);

  useEffect(() => {
    const saved = localStorage.getItem("scrollsmart_preferences");
    if (saved) {
      setPrefs(JSON.parse(saved));
    }
  }, []);

  const savePreferences = (newPrefs: Preferences) => {
    setPrefs(newPrefs);
    localStorage.setItem("scrollsmart_preferences", JSON.stringify(newPrefs));
    toast({
      title: "✅ Preferences Saved",
      description: "Your customization has been applied",
    });
  };

  const resetPreferences = () => {
    setPrefs(defaultPrefs);
    localStorage.setItem("scrollsmart_preferences", JSON.stringify(defaultPrefs));
    toast({
      title: "🔄 Reset Complete",
      description: "All preferences restored to default",
    });
  };

  const themes = [
    { id: "light", name: "Light", gradient: "from-white to-gray-100" },
    { id: "dark", name: "Dark", gradient: "from-gray-900 to-black" },
    { id: "gradient", name: "Gradient", gradient: "from-purple-500 via-pink-500 to-cyan-500" },
    { id: "focus", name: "Focus Mode", gradient: "from-slate-800 to-slate-900" },
  ];

  const sounds = [
    { id: "bell", name: "Soft Bell 🔔", desc: "Gentle chime sound" },
    { id: "water", name: "Calm Water 💧", desc: "Peaceful water drops" },
    { id: "ping", name: "Digital Ping 📱", desc: "Modern notification" },
    { id: "silent", name: "Silent 🔇", desc: "No sound alerts" },
  ];

  return (
    <div className="pb-20 px-4 pt-4 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Customization</h1>
        <p className="text-sm text-muted-foreground">Personalize your experience</p>
      </div>

      {/* Theme Selection */}
      <Card className="p-6 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          App Theme
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => savePreferences({ ...prefs, theme: theme.id as any })}
              className={`p-4 rounded-lg border-2 transition-all ${
                prefs.theme === theme.id
                  ? "border-primary shadow-strong"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className={`h-12 rounded-md bg-gradient-to-r ${theme.gradient} mb-2`} />
              <p className="text-sm font-medium">{theme.name}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Sound Selection */}
      <Card className="p-6 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-primary" />
          Alert Sounds
        </h3>
        <div className="space-y-2">
          {sounds.map((sound) => (
            <button
              key={sound.id}
              onClick={() => {
                savePreferences({ ...prefs, sound: sound.id as any });
                if (sound.id !== "silent") {
                  toast({ title: sound.name, description: "Playing preview..." });
                }
              }}
              className={`w-full p-3 rounded-lg border text-left transition-all ${
                prefs.sound === sound.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <p className="font-medium text-sm">{sound.name}</p>
              <p className="text-xs text-muted-foreground">{sound.desc}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Motivational Quotes */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Quote className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Motivational Quotes</h3>
          </div>
          <Switch
            checked={prefs.quotesEnabled}
            onCheckedChange={(checked) =>
              savePreferences({ ...prefs, quotesEnabled: checked })
            }
          />
        </div>
        {prefs.quotesEnabled && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground mb-2">Show quotes:</p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={prefs.quotesInterval === "hourly" ? "default" : "outline"}
                onClick={() =>
                  savePreferences({ ...prefs, quotesInterval: "hourly" })
                }
              >
                Hourly
              </Button>
              <Button
                size="sm"
                variant={prefs.quotesInterval === "daily" ? "default" : "outline"}
                onClick={() =>
                  savePreferences({ ...prefs, quotesInterval: "daily" })
                }
              >
                Daily
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Daily Goals */}
      <Card className="p-6 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Daily Screen Time Goal
        </h3>
        <div className="mb-3">
          <div className="flex justify-between mb-2">
            <span className="text-sm">Maximum per day</span>
            <span className="text-sm font-medium">
              {Math.floor(prefs.dailyScreenTimeCap / 60)}h {prefs.dailyScreenTimeCap % 60}m
            </span>
          </div>
          <Slider
            value={[prefs.dailyScreenTimeCap]}
            onValueChange={(value) =>
              setPrefs({ ...prefs, dailyScreenTimeCap: value[0] })
            }
            min={60}
            max={720}
            step={30}
          />
        </div>
        <Button
          size="sm"
          className="w-full"
          onClick={() => savePreferences(prefs)}
        >
          Save Goal
        </Button>
      </Card>

      {/* Reset Button */}
      <Button
        variant="outline"
        className="w-full"
        onClick={resetPreferences}
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Reset All Preferences
      </Button>
    </div>
  );
};
