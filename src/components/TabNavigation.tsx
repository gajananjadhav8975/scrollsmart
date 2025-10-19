import { Home, Shield, Lock, Focus, Palette, BarChart3 } from "lucide-react";

type Tab = "usage" | "restrictions" | "permissions" | "focus" | "customization" | "reports";

interface TabNavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => {
  const tabs: Array<{ id: Tab; label: string; icon: any }> = [
    { id: "usage", label: "My Usage", icon: Home },
    { id: "restrictions", label: "Limits", icon: Shield },
    { id: "permissions", label: "Setup", icon: Lock },
    { id: "focus", label: "Focus", icon: Focus },
    { id: "customization", label: "Themes", icon: Palette },
    { id: "reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-border shadow-strong">
      <div className="grid grid-cols-6 h-16 max-w-screen-xl mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-all ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "animate-pulse" : ""}`} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
