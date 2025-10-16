import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { Survey } from "@/components/Survey";
import { Awareness } from "@/components/Awareness";
import { Navigation } from "@/components/Navigation";
import { AnimatedBackground } from "@/components/AnimatedBackground";

type Section = "home" | "dashboard" | "survey" | "awareness";

export interface UserData {
  screenTime: number;
  productiveTime: number;
  nonProductiveTime: number;
  harmfulTime: number;
}

const Index = () => {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [userData, setUserData] = useState<UserData | null>(null);

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <Hero onNavigate={setActiveSection} />;
      case "dashboard":
        return <Dashboard userData={userData} onUserDataUpdate={setUserData} />;
      case "survey":
        return <Survey />;
      case "awareness":
        return <Awareness />;
      default:
        return <Hero onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle relative">
      <AnimatedBackground />
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="pt-16">
        {renderSection()}
      </main>
    </div>
  );
};

export default Index;
