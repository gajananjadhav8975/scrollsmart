import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { Survey } from "@/components/Survey";
import { Awareness } from "@/components/Awareness";
import { Navigation } from "@/components/Navigation";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollTimeTracker } from "@/components/ScrollTimeTracker";
import { InstagramVsReality } from "@/components/InstagramVsReality";
import { DigitalHealthQuiz } from "@/components/DigitalHealthQuiz";
import { MindfulnessTimer } from "@/components/MindfulnessTimer";
import { ScrollControlGame } from "@/components/ScrollControlGame";
import { LiveCounter } from "@/components/LiveCounter";
import { DetoxCalendar } from "@/components/DetoxCalendar";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";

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
        return (
          <>
            <Hero onNavigate={setActiveSection} />
            <ScrollTimeTracker />
            <InstagramVsReality />
            <DigitalHealthQuiz />
            <MindfulnessTimer />
            <ScrollControlGame />
            <LiveCounter />
            <DetoxCalendar />
          </>
        );
      case "dashboard":
        return <Dashboard userData={userData} onUserDataUpdate={setUserData} />;
      case "survey":
        return <Survey />;
      case "awareness":
        return (
          <>
            <Awareness />
            <ScrollTimeTracker />
            <MindfulnessTimer />
          </>
        );
      default:
        return <Hero onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle relative">
      <ScrollProgress />
      <AnimatedBackground />
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <NewsletterPopup />
      <BackToTop />
      <main className="pt-16">
        {renderSection()}
      </main>
    </div>
  );
};

export default Index;
