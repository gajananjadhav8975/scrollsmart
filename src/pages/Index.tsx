import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { LoadingScreen } from "@/components/LoadingScreen";
import { TabNavigation } from "@/components/TabNavigation";
import { ProgressTab } from "@/components/ProgressTab";
import { RewardsPage } from "@/components/RewardsPage";
import { MiniGames } from "@/components/MiniGames";
import { SettingsTab } from "@/components/SettingsTab";
import { FloatingWidget } from "@/components/FloatingWidget";

export interface UserData {
  screenTime: number;
  productiveTime: number;
  nonProductiveTime: number;
  harmfulTime: number;
}

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const renderTab = () => {
    switch (activeTab) {
      case "home":
        return <Hero onNavigate={() => {}} />;
      case "progress":
        return <ProgressTab />;
      case "rewards":
        return <RewardsPage />;
      case "games":
        return <MiniGames />;
      case "settings":
        return <SettingsTab />;
      default:
        return <Hero onNavigate={() => {}} />;
    }
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 dark:from-purple-950 dark:via-pink-950 dark:to-cyan-950 relative overflow-x-hidden">
      <FloatingWidget />
      <main className="pt-4 pb-20 relative z-10 max-w-md mx-auto">
        {renderTab()}
      </main>
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
