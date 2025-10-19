import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { LoadingScreen } from "@/components/LoadingScreen";
import { TabNavigation } from "@/components/TabNavigation";
import { ProgressTab } from "@/components/ProgressTab";
import { RewardsPage } from "@/components/RewardsPage";
import { MiniGames } from "@/components/MiniGames";
import { SettingsTab } from "@/components/SettingsTab";
import { FloatingWidget } from "@/components/FloatingWidget";
import { BackToTop } from "@/components/BackToTop";
import { Onboarding } from "@/components/Onboarding";
import { LiveDashboard } from "@/components/LiveDashboard";
import { InstallPrompt } from "@/components/InstallPrompt";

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
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const onboardingComplete = localStorage.getItem("onboarding_complete");
    if (!onboardingComplete) {
      setShowOnboarding(true);
    }
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case "home":
        return <LiveDashboard />;
      case "progress":
        return <ProgressTab />;
      case "rewards":
        return <RewardsPage />;
      case "games":
        return <MiniGames />;
      case "settings":
        return <SettingsTab />;
      default:
        return <LiveDashboard />;
    }
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  if (showOnboarding) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />;
  }

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 dark:from-purple-950 dark:via-pink-950 dark:to-cyan-950 relative overflow-x-hidden">
        <InstallPrompt />
        <FloatingWidget />
        <main id="main-content" className="pt-4 pb-20 relative z-10 max-w-md mx-auto" tabIndex={-1}>
          {renderTab()}
        </main>
        <BackToTop />
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </>
  );
};

export default Index;
