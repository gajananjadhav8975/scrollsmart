import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, X, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import confetti from "canvas-confetti";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      
      // Show install prompt after 3 seconds if not dismissed before
      setTimeout(() => {
        const dismissed = localStorage.getItem("install_prompt_dismissed");
        if (!dismissed) {
          setShowPrompt(true);
        }
      }, 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setShowPrompt(false);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      // Fallback for browsers that don't support beforeinstallprompt
      toast({
        title: "📱 Install ScrollSmart",
        description: "Tap the share button and select 'Add to Home Screen'",
        duration: 8000,
      });
      return;
    }

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#7c3aed', '#06b6d4', '#facc15', '#10b981'],
      });

      toast({
        title: "🎉 Awesome!",
        description: "ScrollSmart is now installed on your device!",
        duration: 5000,
      });
    }

    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem("install_prompt_dismissed", "true");
  };

  if (!showPrompt && !deferredPrompt) return null;

  return (
    <>
      {/* Floating Install Button */}
      {!showPrompt && deferredPrompt && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top duration-500">
          <Button
            onClick={() => setShowPrompt(true)}
            className="gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:from-purple-600 hover:via-pink-600 hover:to-cyan-600 shadow-strong animate-bounce-slow"
            size="lg"
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">Install App</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </Button>
        </div>
      )}

      {/* Install Prompt Card */}
      {showPrompt && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[90%] animate-in slide-in-from-top duration-500">
          <Card className="border-2 border-primary shadow-strong bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 backdrop-blur-xl">
            <CardContent className="p-6 relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismiss}
                className="absolute top-2 right-2 h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>

              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-4xl animate-bounce">📱</span>
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Install ScrollSmart!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Get the full app experience - works offline, launches instantly, feels native! 🚀
                  </p>
                </div>

                <Button
                  onClick={handleInstall}
                  className="w-full h-12 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:from-purple-600 hover:via-pink-600 hover:to-cyan-600 text-white font-bold text-lg shadow-strong"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Install Now ✨
                </Button>

                <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
                  <div className="flex items-center gap-1">
                    ⚡ Fast
                  </div>
                  <div className="flex items-center gap-1">
                    📴 Offline
                  </div>
                  <div className="flex items-center gap-1">
                    🔒 Secure
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};
