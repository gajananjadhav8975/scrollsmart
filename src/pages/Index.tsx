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
import { LoadingScreen } from "@/components/LoadingScreen";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import { Footer } from "@/components/Footer";
import { SectionReactions } from "@/components/SectionReactions";
import { CursorTrail } from "@/components/CursorTrail";
import { FloatingSocialIcons } from "@/components/FloatingSocialIcons";
import { ScrollProgressCircle } from "@/components/ScrollProgressCircle";
import { ParallaxBackground } from "@/components/ParallaxBackground";
import { AIAssistant } from "@/components/AIAssistant";
import { GamesHub } from "@/components/GamesHub";
import { CookieConsent } from "@/components/CookieConsent";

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
  const [isLoading, setIsLoading] = useState(true);

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return (
          <>
            <Hero onNavigate={setActiveSection} />
            <SectionReactions sectionName="Hero" />
            <GamesHub />
            <SectionReactions sectionName="Mind-Fresh Games" />
            <ScrollTimeTracker />
            <SectionReactions sectionName="Scroll Time Tracker" />
            <InstagramVsReality />
            <SectionReactions sectionName="Instagram vs Reality" />
            <DigitalHealthQuiz />
            <SectionReactions sectionName="Digital Health Quiz" />
            <MindfulnessTimer />
            <SectionReactions sectionName="Mindfulness Timer" />
            <ScrollControlGame />
            <SectionReactions sectionName="Scroll Control Game" />
            <LiveCounter />
            <SectionReactions sectionName="Live Counter" />
            <DetoxCalendar />
            <SectionReactions sectionName="Detox Calendar" />
          </>
        );
      case "dashboard":
        return (
          <>
            <Dashboard userData={userData} onUserDataUpdate={setUserData} />
            <SectionReactions sectionName="Dashboard" />
          </>
        );
      case "survey":
        return (
          <>
            <Survey />
            <SectionReactions sectionName="Survey" />
          </>
        );
      case "awareness":
        return (
          <>
            <Awareness />
            <SectionReactions sectionName="Awareness" />
            <ScrollTimeTracker />
            <MindfulnessTimer />
          </>
        );
      default:
        return <Hero onNavigate={setActiveSection} />;
    }
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 dark:from-purple-950 dark:via-pink-950 dark:to-cyan-950 relative overflow-x-hidden">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded">
        Skip to main content
      </a>
      <CursorTrail />
      <ScrollProgress />
      <ParallaxBackground />
      <FloatingSocialIcons />
      <AnimatedBackground />
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <NewsletterPopup />
      <BackgroundMusic />
      <ScrollProgressCircle />
      <BackToTop />
      <AIAssistant />
      <CookieConsent />
      <main id="main-content" className="pt-16 relative z-10">
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
