import { Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-16 px-4 bg-gradient-to-br from-purple-900 via-indigo-900 to-cyan-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500/20 rounded-full animate-float" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-cyan-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-purple-500/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-8">
          {/* Glowing heart animation */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Heart className="w-20 h-20 text-pink-400 fill-pink-400 animate-pulse" />
              <div className="absolute inset-0 w-20 h-20">
                <Heart className="w-20 h-20 text-pink-300 fill-pink-300 animate-ping" />
              </div>
            </div>
          </div>

          <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Together for a Healthier Digital World 🌍
          </h3>
          
          <p className="text-lg text-white/80 mb-6">
            Every small step towards digital wellness makes a big difference
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center mb-8">
          <div>
            <h4 className="font-bold mb-2 text-pink-300">Quick Links</h4>
            <ul className="space-y-1 text-white/70">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-2 text-purple-300">Resources</h4>
            <ul className="space-y-1 text-white/70">
              <li>Digital Wellbeing Guide</li>
              <li>Research Papers</li>
              <li>Support Groups</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-2 text-cyan-300">Follow Us</h4>
            <ul className="space-y-1 text-white/70">
              <li>Instagram</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
            </ul>
          </div>
        </div>

        <div className="text-center text-white/60 text-sm border-t border-white/20 pt-6">
          <p className="mb-2">© 2025 ScrollSmart | Designed by Govind Jadhav & Team | ENTC Dept</p>
          <p className="text-white/50 text-xs">Be Smart. Stay DigiWise 💙</p>
        </div>
      </div>
    </footer>
  );
};
