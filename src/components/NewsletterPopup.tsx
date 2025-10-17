import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem("newsletter-popup-seen");
    
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 10000); // Show after 10 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (email) {
      localStorage.setItem("newsletter-popup-seen", "true");
      toast({
        title: "Successfully Subscribed! 🎉",
        description: "You'll receive daily digital wellbeing tips starting tomorrow.",
      });
      setIsOpen(false);
      setEmail("");
    }
  };

  const handleClose = () => {
    localStorage.setItem("newsletter-popup-seen", "true");
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4"
          onClick={handleClose}
        >
          <X className="h-4 w-4" />
        </Button>
        
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary/10 rounded-full">
              <Mail className="w-12 h-12 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-2xl text-center">
            Get 1 Tip a Day for Digital Balance
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            Join thousands receiving daily motivation and practical tips for healthier digital habits.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Button type="submit" className="w-full" size="lg">
              Subscribe Now
            </Button>
            <Button 
              type="button" 
              variant="ghost" 
              className="w-full"
              onClick={handleClose}
            >
              Maybe Later
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            ✨ Free forever. Unsubscribe anytime. No spam, we promise!
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};
