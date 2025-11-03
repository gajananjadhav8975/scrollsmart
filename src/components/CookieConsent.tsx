import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";

export const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setTimeout(() => setShow(true), 2000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <Card className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 p-4 shadow-2xl">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <h3 className="font-semibold mb-2">🍪 Privacy First</h3>
          <p className="text-sm text-muted-foreground mb-4">
            We use local storage to save your preferences and track your progress. No data leaves your device.
          </p>
          <div className="flex gap-2">
            <Button onClick={handleAccept} size="sm" className="flex-1">
              Accept
            </Button>
            <Button onClick={handleDecline} variant="outline" size="sm" className="flex-1">
              Decline
            </Button>
          </div>
        </div>
        <button 
          onClick={handleDecline}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close consent banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
};