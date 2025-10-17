import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Instagram, Heart, Eye } from "lucide-react";

export const InstagramVsReality = () => {
  return (
    <section className="py-20 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <Instagram className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
          <h2 className="text-4xl font-bold mb-4">Instagram vs Reality</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Not everything online is real. Your value isn't measured in likes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover:scale-105 transition-transform duration-300 shadow-strong border-4 border-primary/20">
            <CardHeader className="bg-gradient-hero text-white">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Eye className="w-6 h-6" />
                What We See
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="aspect-square bg-gradient-to-br from-pink-400 to-purple-600 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>
                <div className="text-center z-10 text-white">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="text-2xl font-bold">Perfect Shot</p>
                  <p className="text-sm mt-2 opacity-90">✨ Filters Applied</p>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <Heart className="w-6 h-6 fill-white text-white" />
                  <span className="text-white font-bold">999+</span>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Perfect lighting & angles</li>
                <li>✓ 20+ filters applied</li>
                <li>✓ Edited for hours</li>
                <li>✓ Shows only the best moments</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-transform duration-300 shadow-strong border-4 border-secondary/20">
            <CardHeader className="bg-gradient-wellness text-white">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Heart className="w-6 h-6" />
                What's Real
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="aspect-square bg-gradient-to-br from-amber-200 to-orange-300 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.05),transparent)]"></div>
                <div className="text-center z-10">
                  <div className="text-6xl mb-4">🌟</div>
                  <p className="text-2xl font-bold">Authentic Life</p>
                  <p className="text-sm mt-2">✨ No Filters Needed</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Natural moments & imperfections</li>
                <li>✓ Real emotions, not poses</li>
                <li>✓ Unedited & spontaneous</li>
                <li>✓ Shows the whole story</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block p-8 bg-card rounded-2xl shadow-medium border-2 border-primary/20">
            <p className="text-2xl font-bold text-foreground mb-2">
              Remember: You are enough, just as you are! 💚
            </p>
            <p className="text-muted-foreground">
              Social media shows highlights, not the full picture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
