import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Bell, Clock, AlertCircle, CheckCircle2, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import confetti from "canvas-confetti";

interface Permission {
  id: string;
  name: string;
  description: string;
  icon: typeof Bell;
  enabled: boolean;
}

export const PermissionsCenter = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [showPermissionPrompt, setShowPermissionPrompt] = useState(false);
  const [currentPermission, setCurrentPermission] = useState<string | null>(null);
  const { toast } = useToast();

  const [permissions, setPermissions] = useState<Permission[]>([
    {
      id: "notifications",
      name: "Allow Notifications",
      description: "ScrollSmart will remind you when your limit is close.",
      icon: Bell,
      enabled: false,
    },
    {
      id: "monitoring",
      name: "Enable App Usage Monitoring",
      description: "Helps track how long you spend on each app.",
      icon: Clock,
      enabled: false,
    },
    {
      id: "alerts",
      name: "Daily Screen Limit Alerts",
      description: "Sends motivational reminders when you're using phone too much.",
      icon: AlertCircle,
      enabled: false,
    },
  ]);

  useEffect(() => {
    const savedPermissions = localStorage.getItem("scrollsmart_permissions");
    if (savedPermissions) {
      const parsed = JSON.parse(savedPermissions);
      setPermissions((prev) =>
        prev.map((p) => ({
          ...p,
          enabled: parsed[p.id] || false,
        }))
      );
    }
  }, []);

  const handleToggle = (permissionId: string, enabled: boolean) => {
    if (enabled) {
      setCurrentPermission(permissionId);
      setShowPermissionPrompt(true);
    } else {
      updatePermission(permissionId, false);
    }
  };

  const handleAllowPermission = async () => {
    if (!currentPermission) return;

    updatePermission(currentPermission, true);
    setShowPermissionPrompt(false);
    
    // Show confetti animation
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#7c3aed', '#06b6d4', '#facc15'],
    });

    toast({
      title: "✅ Permission Granted!",
      description: "ScrollSmart will now help you maintain digital balance.",
      duration: 5000,
    });

    // Request browser notification permission if enabling notifications
    if (currentPermission === "notifications" && "Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        new Notification("ScrollSmart Notifications Enabled", {
          body: "You'll receive helpful reminders about your screen time!",
          icon: "/icon-192.png",
        });
      }
    }

    setCurrentPermission(null);
  };

  const handleDenyPermission = () => {
    setShowPermissionPrompt(false);
    setCurrentPermission(null);
  };

  const updatePermission = (permissionId: string, enabled: boolean) => {
    const updatedPermissions = permissions.map((p) =>
      p.id === permissionId ? { ...p, enabled } : p
    );
    setPermissions(updatedPermissions);

    const permissionsObj = updatedPermissions.reduce(
      (acc, p) => ({ ...acc, [p.id]: p.enabled }),
      {}
    );
    localStorage.setItem("scrollsmart_permissions", JSON.stringify(permissionsObj));
  };

  const permissionName = permissions.find((p) => p.id === currentPermission)?.name;
  const activeCount = permissions.filter((p) => p.enabled).length;

  return (
    <>
      {/* Permissions Widget */}
      <div className="fixed top-20 right-4 z-40 animate-fade-in">
        <Card className="p-3 bg-card/95 backdrop-blur-lg border-2 border-primary/20 shadow-strong">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDialog(true)}
            className="gap-2"
          >
            <Settings className="w-4 h-4" />
            <div className="text-xs">
              {permissions.map((p) => (
                <span key={p.id} className="inline-block mr-1">
                  {p.name.split(" ")[1]} {p.enabled ? "✅" : "❌"}
                </span>
              ))}
            </div>
          </Button>
        </Card>
      </div>

      {/* Permissions Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <Settings className="w-8 h-8 text-primary" />
              Permissions & Access
            </DialogTitle>
            <DialogDescription>
              Control how ScrollSmart helps you maintain digital wellness
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-6">
            <Card className="p-4 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg">{activeCount} of {permissions.length}</p>
                  <p className="text-sm text-muted-foreground">Permissions enabled</p>
                </div>
                <CheckCircle2 className="w-12 h-12 text-primary animate-pulse" />
              </div>
            </Card>

            {permissions.map((permission) => {
              const Icon = permission.icon;
              return (
                <Card
                  key={permission.id}
                  className={`p-6 transition-all ${
                    permission.enabled
                      ? "bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-green-500/30"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          permission.enabled
                            ? "bg-gradient-to-br from-green-500 to-cyan-500"
                            : "bg-muted"
                        }`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Label htmlFor={permission.id} className="text-lg font-bold cursor-pointer">
                            {permission.name}
                          </Label>
                          {permission.enabled && (
                            <CheckCircle2 className="w-5 h-5 text-green-500 animate-pulse" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{permission.description}</p>
                      </div>
                    </div>
                    <Switch
                      id={permission.id}
                      checked={permission.enabled}
                      onCheckedChange={(checked) => handleToggle(permission.id, checked)}
                      className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-green-500 data-[state=checked]:to-cyan-500"
                    />
                  </div>
                </Card>
              );
            })}

            <Card className="p-4 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10 border-primary/20 text-center">
              <p className="text-sm font-medium">
                💡 All permissions remain saved across sessions
              </p>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Permission Request Dialog */}
      <Dialog open={showPermissionPrompt} onOpenChange={setShowPermissionPrompt}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Allow ScrollSmart to {permissionName?.toLowerCase()}?</DialogTitle>
            <DialogDescription className="pt-4">
              This helps us track your usage and remind you to take breaks for better digital wellness.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 pt-4">
            <Button
              onClick={handleAllowPermission}
              className="w-full h-12 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600"
            >
              Allow
            </Button>
            <Button variant="outline" onClick={handleDenyPermission} className="w-full">
              Deny
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
