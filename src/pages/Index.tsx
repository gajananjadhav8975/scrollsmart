import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { Survey } from "@/components/Survey";
import { Awareness } from "@/components/Awareness";
import { Navigation } from "@/components/Navigation";

type Section = "home" | "dashboard" | "survey" | "awareness";

const Index = () => {
  const [activeSection, setActiveSection] = useState<Section>("home");

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <Hero onNavigate={setActiveSection} />;
      case "dashboard":
        return <Dashboard />;
      case "survey":
        return <Survey />;
      case "awareness":
        return <Awareness />;
      default:
        return <Hero onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="pt-16">
        {renderSection()}
      </main>
    </div>
  );
};

export default Index;
