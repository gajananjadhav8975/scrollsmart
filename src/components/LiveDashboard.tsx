import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Smartphone, TrendingUp, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

export const LiveDashboard = () => {
  const [liveData, setLiveData] = useState([
    { name: "Productive", value: 45, color: "hsl(var(--secondary))" },
    { name: "Non-Productive", value: 35, color: "hsl(var(--warning))" },
    { name: "Harmful", value: 20, color: "hsl(var(--destructive))" },
  ]);

  const [totalTime, setTotalTime] = useState(0);

  useEffect(() => {
    // Track page visibility for real-time updates
    let startTime = Date.now();
    let interval: NodeJS.Timeout;

    const updateData = () => {
      const currentTime = Date.now();
      const elapsedMinutes = Math.floor((currentTime - startTime) / 60000);

      setLiveData((prev) => {
        const randomIndex = Math.floor(Math.random() * 3);
        const increment = Math.floor(Math.random() * 3) + 1;
        
        return prev.map((item, index) => 
          index === randomIndex 
            ? { ...item, value: item.value + increment }
            : item
        );
      });
      
      setTotalTime((prev) => prev + 1);
    };

    // Update every 3 seconds for more engaging feel
    interval = setInterval(updateData, 3000);

    // Track when user returns to tab
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        startTime = Date.now();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const total = liveData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-4 pb-20 px-4 animate-in fade-in slide-in-from-bottom duration-500">
      <Card className="border-border shadow-medium bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-6 h-6 text-primary animate-pulse" />
            <h2 className="text-2xl font-bold text-foreground">Live Dashboard</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Real-time tracking of your device usage
          </p>
        </CardContent>
      </Card>

      {/* Live Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-border shadow-medium">
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 text-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{liveData[0].value}m</div>
            <p className="text-xs text-muted-foreground">Productive</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-medium">
          <CardContent className="p-4 text-center">
            <AlertCircle className="w-6 h-6 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{liveData[1].value}m</div>
            <p className="text-xs text-muted-foreground">Casual</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-medium">
          <CardContent className="p-4 text-center">
            <AlertCircle className="w-6 h-6 text-destructive mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{liveData[2].value}m</div>
            <p className="text-xs text-muted-foreground">Harmful</p>
          </CardContent>
        </Card>
      </div>

      {/* Live Pie Chart */}
      <Card className="border-border shadow-medium">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            Usage Breakdown
            <span className="inline-flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          </h3>
          
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={liveData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                animationDuration={500}
              >
                {liveData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Screen Time Today</span>
              <span className="text-lg font-bold text-foreground">{total} minutes</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* App Usage List */}
      <Card className="border-border shadow-medium">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Top Apps</h3>
          <div className="space-y-3">
            {[
              { name: "Instagram", time: "45m", category: "Social", color: "bg-destructive" },
              { name: "YouTube", time: "32m", category: "Video", color: "bg-warning" },
              { name: "Gmail", time: "18m", category: "Productive", color: "bg-secondary" },
              { name: "Twitter", time: "25m", category: "Social", color: "bg-destructive" },
            ].map((app) => (
              <div key={app.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${app.color}`} />
                  <div>
                    <p className="font-medium text-foreground">{app.name}</p>
                    <p className="text-xs text-muted-foreground">{app.category}</p>
                  </div>
                </div>
                <span className="font-semibold text-foreground">{app.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
