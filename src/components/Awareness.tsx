import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Users, 
  Megaphone, 
  GraduationCap,
  Heart,
  Brain,
  Moon,
  Battery
} from "lucide-react";

export const Awareness = () => {
  return (
    <div id="awareness-section" className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2">Awareness Campaign</h1>
        <p className="text-muted-foreground">
          Building healthier digital habits through education and community engagement
        </p>
      </div>

      {/* Campaign Overview */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="border-border shadow-soft bg-gradient-hero text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="w-5 h-5" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-primary-foreground/90">
              To raise awareness about mobile phone misuse and promote responsible digital habits 
              among students and communities through AI-powered tools and educational campaigns.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft bg-gradient-wellness text-secondary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Community Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-secondary-foreground/90">
              We've engaged with 100+ participants, conducted awareness sessions in schools and 
              colleges, and collaborated with local authorities to promote digital wellbeing.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Digital Health Tips */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
          Digital Wellbeing Tips
        </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 group">
            <CardHeader>
              <Moon className="w-8 h-8 text-primary mb-2 group-hover:animate-pulse" />
              <CardTitle className="text-lg">Better Sleep</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Avoid screens 1 hour before bed. Blue light disrupts your natural sleep cycle.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 group">
            <CardHeader>
              <Battery className="w-8 h-8 text-secondary mb-2 group-hover:animate-pulse" />
              <CardTitle className="text-lg">Take Breaks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Follow the 20-20-20 rule: Every 20 minutes, look 20 feet away for 20 seconds.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 group">
            <CardHeader>
              <Brain className="w-8 h-8 text-warning mb-2 group-hover:animate-pulse" />
              <CardTitle className="text-lg">Mindful Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Set app time limits and use focus modes to reduce distractions.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 group">
            <CardHeader>
              <Heart className="w-8 h-8 text-destructive mb-2 group-hover:animate-pulse" />
              <CardTitle className="text-lg">Real Connections</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Prioritize face-to-face interactions over digital communication.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Campaign Activities */}
      <Card className="border-border shadow-soft mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Campaign Activities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <BookOpen className="w-6 h-6 text-primary mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Educational Sessions</h3>
                <p className="text-sm text-muted-foreground">
                  Conducting workshops in schools and colleges on digital literacy and responsible phone usage.
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">Offline</Badge>
                  <Badge variant="secondary">Online</Badge>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <Users className="w-6 h-6 text-secondary mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Poster Exhibitions</h3>
                <p className="text-sm text-muted-foreground">
                  Displaying awareness posters with themes like "Control Your Phone Before It Controls You" in public spaces.
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge>Campus Events</Badge>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <Megaphone className="w-6 h-6 text-warning mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Street Plays & Skits</h3>
                <p className="text-sm text-muted-foreground">
                  Creative performances highlighting the dangers of phone addiction and promoting digital detox.
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline">Community</Badge>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <GraduationCap className="w-6 h-6 text-destructive mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Expert Sessions</h3>
                <p className="text-sm text-muted-foreground">
                  Inviting cybercrime experts and mental health professionals to speak about safe digital practices.
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">Professional</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Messages */}
      <Card className="border-border shadow-soft bg-primary/5">
        <CardHeader>
          <CardTitle>Key Awareness Messages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">⚠️ Warning Signs of Misuse:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Sleep disturbances and insomnia</li>
                <li>• Reduced productivity and focus</li>
                <li>• Social isolation and anxiety</li>
                <li>• Physical issues (eye strain, neck pain)</li>
                <li>• Neglecting real-world responsibilities</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">✅ Healthy Digital Habits:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Use built-in screen time features</li>
                <li>• Create phone-free zones and times</li>
                <li>• Enable Do Not Disturb during work/study</li>
                <li>• Uninstall addictive apps or set limits</li>
                <li>• Practice digital detox regularly</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
