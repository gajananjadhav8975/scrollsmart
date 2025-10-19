import { Card, CardContent } from "./ui/card";
import { Switch } from "./ui/switch";
import { Settings, Bell, Moon, Volume2, Smartphone } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const SettingsTab = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [sounds, setSounds] = useState(true);
  const { toast } = useToast();

  const handleToggle = (setting: string, value: boolean) => {
    toast({
      title: "Setting Updated",
      description: `${setting} ${value ? "enabled" : "disabled"}`,
    });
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
              onCheckedChange={(checked) => {
                setDarkMode(checked);
                handleToggle("Dark Mode", checked);
              }}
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

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">App Version</p>
                <p className="text-xs text-muted-foreground">v1.0.0</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
