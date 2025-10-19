import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Clock, TrendingUp, TrendingDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AppUsage {
  id: string;
  name: string;
  icon: string;
  category: string;
  todayMinutes: number;
  weeklyAvg: number;
  limit: number;
  status: "ok" | "near" | "blocked";
}

export const MyUsage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [apps, setApps] = useState<AppUsage[]>([
    { id: "instagram", name: "Instagram", icon: "📸", category: "Social", todayMinutes: 45, weeklyAvg: 52, limit: 60, status: "ok" },
    { id: "youtube", name: "YouTube", icon: "▶️", category: "Video", todayMinutes: 80, weeklyAvg: 65, limit: 90, status: "near" },
    { id: "whatsapp", name: "WhatsApp", icon: "💬", category: "Messaging", todayMinutes: 35, weeklyAvg: 40, limit: 120, status: "ok" },
    { id: "twitter", name: "X (Twitter)", icon: "🐦", category: "Social", todayMinutes: 25, weeklyAvg: 30, limit: 45, status: "ok" },
    { id: "snapchat", name: "Snapchat", icon: "👻", category: "Social", todayMinutes: 60, weeklyAvg: 55, limit: 60, status: "blocked" },
    { id: "bgmi", name: "BGMI", icon: "🎮", category: "Gaming", todayMinutes: 40, weeklyAvg: 70, limit: 90, status: "ok" },
  ]);

  const totalToday = apps.reduce((sum, app) => sum + app.todayMinutes, 0);
  const totalLimit = apps.reduce((sum, app) => sum + app.limit, 0);
  const avgProgress = (totalToday / totalLimit) * 100;

  const filteredApps = apps.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20 px-4 pt-4 max-w-screen-xl mx-auto">
      {/* Header Stats */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Today's Summary</h1>
        <p className="text-sm text-muted-foreground">Real-time app usage tracking</p>
      </div>

      {/* Total Time Card */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Screen Time</p>
            <p className="text-4xl font-bold">{Math.floor(totalToday / 60)}h {totalToday % 60}m</p>
          </div>
          <Clock className="w-12 h-12 text-primary animate-pulse" />
        </div>
        <Progress value={avgProgress} className="h-3 mb-2" />
        <p className="text-xs text-muted-foreground">
          {avgProgress < 70 ? "Great balance today! 🌟" : avgProgress < 90 ? "Approaching limits ⚠️" : "Over limit - time to take a break! 😅"}
        </p>
      </Card>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search apps..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* All Apps List */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold mb-3">All Apps</h2>
        {filteredApps.map((app) => {
          const progress = (app.todayMinutes / app.limit) * 100;
          const remaining = Math.max(0, app.limit - app.todayMinutes);
          const trend = app.todayMinutes > app.weeklyAvg;

          return (
            <Card
              key={app.id}
              className={`p-4 ${
                app.status === "blocked"
                  ? "border-destructive/50 bg-destructive/5"
                  : app.status === "near"
                  ? "border-warning/50 bg-warning/5"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{app.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="font-bold">{app.name}</p>
                      <p className="text-xs text-muted-foreground">{app.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{app.todayMinutes}m</p>
                      <p className="text-xs text-muted-foreground">/ {app.limit}m</p>
                    </div>
                  </div>
                  <Progress value={progress} className="h-2 mb-2" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {app.status === "blocked" ? "Blocked ⛔" : `${remaining}m left`}
                    </span>
                    <div className="flex items-center gap-1">
                      {trend ? (
                        <>
                          <TrendingUp className="w-3 h-3 text-destructive" />
                          <span className="text-destructive">
                            +{app.todayMinutes - app.weeklyAvg}m
                          </span>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="w-3 h-3 text-green-600" />
                          <span className="text-green-600">
                            -{app.weeklyAvg - app.todayMinutes}m
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
