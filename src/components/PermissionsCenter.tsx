import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Smartphone, Bell, BellOff, AlertCircle, CheckCircle2, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

interface AndroidPermission {
  id: string;
  name: string;
  description: string;
  benefit: string;
  icon: any;
  status: "granted" | "partial" | "not_granted";
  required: boolean;
}

export const PermissionsCenter = () => {
  const { toast } = useToast();
  const [permissions, setPermissions] = useState<AndroidPermission[]>([
    {
      id: "usage_access",
      name: "Usage Access",
      description: "PACKAGE_USAGE_STATS permission",
      benefit: "See all apps' usage per-app and per-hour",
      icon: Smartphone,
      status: "not_granted",
      required: true,
    },
    {
      id: "overlay",
      name: "Draw Over Apps",
      description: "SYSTEM_ALERT_WINDOW permission",
      benefit: "Required for blocking overlays when limits are reached",
      icon: Shield,
      status: "not_granted",
      required: true,
    },
    {
      id: "notifications",
      name: "Notifications",
      description: "POST_NOTIFICATIONS permission",
      benefit: "Receive reminders, achievements, and limit alerts",
      icon: Bell,
      status: "not_granted",
      required: true,
    },
    {
      id: "dnd",
      name: "Do Not Disturb Access",
      description: "Notification Policy Access",
      benefit: "Silence notifications during Focus Schedule",
      icon: BellOff,
      status: "not_granted",
      required: false,
    },
    {
      id: "battery",
      name: "Battery Optimization Exemption",
      description: "Disable battery optimization",
      benefit: "Background persistence for accurate tracking",
      icon: AlertCircle,
      status: "not_granted",
      required: false,
    },
  ]);

  const grantedCount = permissions.filter((p) => p.status === "granted").length;
  const totalCount = permissions.length;
  const setupProgress = (grantedCount / totalCount) * 100;

  const handleGrantPermission = (id: string) => {
    setPermissions(
      permissions.map((p) =>
        p.id === id ? { ...p, status: "granted" as const } : p
      )
    );
    
    toast({
      title: "✅ Permission Granted",
      description: "This permission has been enabled successfully",
    });

    const updatedPerms = permissions.map((p) =>
      p.id === id ? { ...p, status: "granted" as const } : p
    );
    const allRequired = updatedPerms
      .filter((p) => p.required)
      .every((p) => p.status === "granted");
    
    if (allRequired) {
      setTimeout(() => {
        toast({
          title: "🎉 Setup Complete!",
          description: "All required permissions are granted. ScrollSmart is ready!",
        });
      }, 500);
    }
  };

  const handleGrantAll = () => {
    toast({
      title: "🚀 Opening Step-by-Step Guide",
      description: "Follow the instructions to grant all permissions",
    });
  };

  return (
    <div className="pb-20 px-4 pt-4 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Permissions Setup</h1>
        <p className="text-sm text-muted-foreground">
          Android permissions required for full app enforcement
        </p>
      </div>

      {/* Progress Card */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-primary/20">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Setup Progress</p>
            <p className="text-3xl font-bold">
              {grantedCount}/{totalCount}
            </p>
          </div>
          <Settings className="w-10 h-10 text-primary animate-pulse" />
        </div>
        <Progress value={setupProgress} className="mb-2 h-3" />
        <p className="text-xs text-muted-foreground">
          {setupProgress === 100
            ? "All permissions granted! 🎉"
            : "Grant all permissions for accurate tracking and blocking"}
        </p>
      </Card>

      {/* Grant All Button */}
      {setupProgress < 100 && (
        <Button
          onClick={handleGrantAll}
          size="lg"
          className="w-full mb-6 animate-pulse"
        >
          Grant All (Step-by-Step)
        </Button>
      )}

      {/* Permissions List */}
      <div className="space-y-3">
        {permissions.map((perm) => {
          const Icon = perm.icon;
          return (
            <Card
              key={perm.id}
              className={`p-4 ${
                perm.status === "granted"
                  ? "border-primary/50 bg-primary/5"
                  : "border-border"
              }`}
            >
              <div className="flex items-start gap-3 mb-3">
                <Icon
                  className={`w-6 h-6 mt-1 ${
                    perm.status === "granted"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-bold">{perm.name}</p>
                    {perm.status === "granted" ? (
                      <Badge className="bg-primary">Granted</Badge>
                    ) : perm.status === "partial" ? (
                      <Badge variant="outline" className="border-warning text-warning">
                        Partial
                      </Badge>
                    ) : (
                      <Badge variant="outline">Not Granted</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {perm.description}
                  </p>
                  <div className="flex items-start gap-2 p-2 bg-muted/50 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">Benefit:</span>{" "}
                      {perm.benefit}
                    </p>
                  </div>
                </div>
              </div>

              {perm.status !== "granted" && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleGrantPermission(perm.id)}
                    className="flex-1"
                  >
                    Grant
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    Guide
                  </Button>
                </div>
              )}

              {perm.status === "granted" && (
                <div className="flex items-center gap-2 p-2 bg-primary/10 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    Permission active and working
                  </span>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Info Card */}
      <Card className="mt-6 p-4 bg-muted/50">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-medium mb-1">Privacy First</p>
            <p className="text-xs text-muted-foreground">
              All data stays on your device. ScrollSmart only logs aggregate usage - no
              app content is accessed. You can revoke permissions anytime from Android
              settings.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
