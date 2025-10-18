import { Card } from "@/components/ui/card";
import { Users, Heart, Target } from "lucide-react";

export const AboutProject = () => {
  return (
    <section className="py-20 px-4 relative" id="about">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
            About This Project
          </h2>
        </div>

        <Card className="p-8 md:p-12 backdrop-blur-lg bg-card/50 border-2 border-primary/20 shadow-strong animate-scale-in">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Community Driven</h3>
              <p className="text-muted-foreground text-sm">Built by students, for students</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-500 to-cyan-500 flex items-center justify-center">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Mission Focused</h3>
              <p className="text-muted-foreground text-sm">Promoting digital wellness</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Youth Impact</h3>
              <p className="text-muted-foreground text-sm">Empowering healthier habits</p>
            </div>
          </div>

          <div className="text-center space-y-4">
            <p className="text-lg leading-relaxed">
              This website is created as part of a <span className="font-bold text-primary">community engagement project</span> by{" "}
              <span className="font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Govind Jadhav & Team
              </span>
              , ENTC Department.
            </p>
            
            <p className="text-lg leading-relaxed text-muted-foreground">
              Our mission is to help students and youth build healthier digital habits and reduce social media overuse.
            </p>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground italic">
                "Together, we're creating a generation that's digitally aware and mentally healthy."
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
