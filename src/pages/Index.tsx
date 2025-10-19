import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { TabNavigation } from "@/components/TabNavigation";
import { MyUsage } from "@/components/MyUsage";
import { Restrictions } from "@/components/Restrictions";
import { PermissionsCenter } from "@/components/PermissionsCenter";
import { FocusMode } from "@/components/FocusMode";
import { Customization } from "@/components/Customization";
import { Reports } from "@/components/Reports";

type Tab = "usage" | "restrictions" | "permissions" | "focus" | "customization" | "reports";

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>("usage");
  const [isLoading, setIsLoading] = useState(true);

  const renderTab = () => {
    switch (activeTab) {
      case "usage":
        return <MyUsage />;
      case "restrictions":
        return <Restrictions />;
      case "permissions":
        return <PermissionsCenter />;
      case "focus":
        return <FocusMode />;
      case "customization":
        return <Customization />;
      case "reports":
        return <Reports />;
      default:
        return <MyUsage />;
    }
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="h-14 max-w-screen-xl mx-auto px-4 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent animate-glow-pulse">
            ScrollSmart
          </h1>
          <div className="text-xs text-muted-foreground">Android Edition</div>
        </div>
      </header>

      <main className="pt-14">
        {renderTab()}
      </main>

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
