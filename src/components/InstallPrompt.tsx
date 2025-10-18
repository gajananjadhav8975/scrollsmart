import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Smartphone, Download, CheckCircle2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallPrompt = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const hasSeenInstall = localStorage.getItem("scrollsmart_seen_install");
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches;

    if (!hasSeenInstall && !isInstalled) {
      setTimeout(() => setShowBanner(true), 30000); // Show after 30 seconds
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      toast({
        title: "Install from Browser",
        description: "Please use your browser's menu to add ScrollSmart to your home screen.",
        duration: 7000,
      });
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      toast({
        title: "✅ ScrollSmart installed successfully!",
        description: "You can now control your app limits anytime.",
        duration: 5000,
      });
      localStorage.setItem("scrollsmart_seen_install", "true");
      setShowDialog(false);
      setShowBanner(false);
    }
    
    setDeferredPrompt(null);
  };

  const handleClose = () => {
    setShowDialog(false);
    localStorage.setItem("scrollsmart_seen_install", "true");
  };

  return (
    <>
      {/* Header Install Button */}
      <Button
        onClick={() => setShowDialog(true)}
        className="gap-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
        size="sm"
      >
        <Download className="w-4 h-4" />
        Get the App
      </Button>

      {/* Install Banner */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 p-4 shadow-strong animate-slide-in-right">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="w-6 h-6 text-white animate-bounce" />
              <p className="text-white font-medium">
                Install ScrollSmart for full control 💪 — Tap to Download
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setShowDialog(true)}
                size="sm"
                className="bg-white text-purple-600 hover:bg-white/90"
              >
                Install
              </Button>
              <Button
                onClick={() => {
                  setShowBanner(false);
                  localStorage.setItem("scrollsmart_seen_install", "true");
                }}
                size="sm"
                variant="ghost"
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Install Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <Smartphone className="w-8 h-8 text-primary animate-pulse" />
              Install ScrollSmart
            </DialogTitle>
            <DialogDescription className="text-base pt-4">
              Get faster access, full-screen experience, and smart reminders directly on your phone.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg p-6 border border-purple-500/20">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <p className="text-sm">Works offline</p>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <p className="text-sm">Native app experience</p>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <p className="text-sm">Smart notifications & reminders</p>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <p className="text-sm">Full control of app limits</p>
                </div>
              </div>
            </div>

            <Button
              onClick={handleInstall}
              className="w-full h-12 text-lg bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 hover:from-purple-700 hover:via-pink-700 hover:to-cyan-700 animate-pulse"
            >
              <Download className="w-5 h-5 mr-2" />
              Install on My Device
            </Button>

            <Button
              variant="outline"
              onClick={handleClose}
              className="w-full"
            >
              Maybe Later
            </Button>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-center text-muted-foreground mb-2">
                Or install from your browser menu
              </p>
              <p className="text-xs text-center text-muted-foreground">
                iOS: Share → Add to Home Screen<br />
                Android: Menu → Install App
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
