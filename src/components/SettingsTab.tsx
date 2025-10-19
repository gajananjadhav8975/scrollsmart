import { Card, CardContent } from "./ui/card";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { Settings, Bell, Moon, Volume2, Smartphone, Eye, Type, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export const SettingsTab = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [sounds, setSounds] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [textSize, setTextSize] = useState<"small" | "medium" | "large">("medium");
  const { toast } = useToast();

  useEffect(() => {
    // Load saved preferences
    const savedHighContrast = localStorage.getItem("high_contrast") === "true";
    const savedTextSize = (localStorage.getItem("text_size") as "small" | "medium" | "large") || "medium";
    const savedDarkMode = localStorage.getItem("dark_mode") !== "false";

    setHighContrast(savedHighContrast);
    setTextSize(savedTextSize);
    setDarkMode(savedDarkMode);

    // Apply settings
    if (savedHighContrast) {
      document.documentElement.classList.add("high-contrast");
    }
    document.documentElement.classList.remove("text-size-small", "text-size-medium", "text-size-large");
    document.documentElement.classList.add(`text-size-${savedTextSize}`);
    
    if (savedDarkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleToggle = (setting: string, value: boolean) => {
    toast({
      title: "Setting Updated",
      description: `${setting} ${value ? "enabled" : "disabled"}`,
    });
  };

  const handleHighContrast = (checked: boolean) => {
    setHighContrast(checked);
    localStorage.setItem("high_contrast", String(checked));
    if (checked) {
      document.documentElement.classList.add("high-contrast");
    } else {
      document.documentElement.classList.remove("high-contrast");
    }
    handleToggle("High Contrast Mode", checked);
  };

  const handleTextSize = (size: "small" | "medium" | "large") => {
    setTextSize(size);
    localStorage.setItem("text_size", size);
    document.documentElement.classList.remove("text-size-small", "text-size-medium", "text-size-large");
    document.documentElement.classList.add(`text-size-${size}`);
    toast({
      title: "Text Size Updated",
      description: `Text size set to ${size}`,
    });
  };

  const handleDarkMode = (checked: boolean) => {
    setDarkMode(checked);
    localStorage.setItem("dark_mode", String(checked));
    if (checked) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    handleToggle("Dark Mode", checked);
  };

  return (
    <div className="space-y-6 pb-20 px-4 animate-in fade-in slide-in-from-bottom duration-500">
      <Card className="border-border shadow-medium bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <Settings className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Settings</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Customize your ScrollSmart experience
          </p>
        </CardContent>
      </Card>

      <Card className="border-border shadow-medium">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Notifications</p>
                <p className="text-xs text-muted-foreground">Get usage reminders</p>
              </div>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={(checked) => {
                setNotifications(checked);
                handleToggle("Notifications", checked);
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Easy on the eyes</p>
              </div>
            </div>
            <Switch
              checked={darkMode}
              onCheckedChange={handleDarkMode}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Sounds</p>
                <p className="text-xs text-muted-foreground">Audio feedback</p>
              </div>
            </div>
            <Switch
              checked={sounds}
              onCheckedChange={(checked) => {
                setSounds(checked);
                handleToggle("Sounds", checked);
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card className="border-border shadow-medium">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-secondary" />
            <h3 className="text-lg font-semibold text-foreground">Accessibility</h3>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">High Contrast Mode</p>
                <p className="text-xs text-muted-foreground">Enhanced visibility</p>
              </div>
            </div>
            <Switch
              checked={highContrast}
              onCheckedChange={handleHighContrast}
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-3">
              <Type className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Text Size</p>
                <p className="text-xs text-muted-foreground">Adjust readability</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={textSize === "small" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTextSize("small")}
                className="flex-1"
              >
                Small
              </Button>
              <Button
                variant={textSize === "medium" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTextSize("medium")}
                className="flex-1"
              >
                Medium
              </Button>
              <Button
                variant={textSize === "large" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTextSize("large")}
                className="flex-1"
              >
                Large
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border shadow-medium">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <Smartphone className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">App Version</p>
              <p className="text-xs text-muted-foreground">v1.0.0</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
