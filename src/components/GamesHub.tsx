import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ColorMatchGame } from "./games/ColorMatchGame";
import { WordScrambleGame } from "./games/WordScrambleGame";
import { ReactionTimeGame } from "./games/ReactionTimeGame";
import { YogaBreathGame } from "./games/YogaBreathGame";
import { EyeRelaxGame } from "./games/EyeRelaxGame";
import { BrainPuzzleGame } from "./games/BrainPuzzleGame";
import { MindfulWalkGame } from "./games/MindfulWalkGame";

export const GamesHub = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Mind-Fresh Games 🎮
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Relax, refresh your mind, and take care of your wellbeing
        </p>

        <Tabs defaultValue="color" className="w-full">
          <TabsList className="grid grid-cols-4 gap-2 h-auto mb-8 bg-card/50 p-2">
            <TabsTrigger value="color">🎨 Color Match</TabsTrigger>
            <TabsTrigger value="word">📝 Word Scramble</TabsTrigger>
            <TabsTrigger value="reaction">⚡ Reaction Time</TabsTrigger>
            <TabsTrigger value="yoga">🧘 Yoga Breath</TabsTrigger>
          </TabsList>
          <TabsList className="grid grid-cols-3 gap-2 h-auto mb-8 bg-card/50 p-2">
            <TabsTrigger value="eyes">👁️ Eye Relax</TabsTrigger>
            <TabsTrigger value="brain">🧠 Brain Puzzle</TabsTrigger>
            <TabsTrigger value="walk">🚶 Mindful Walk</TabsTrigger>
          </TabsList>

          <TabsContent value="color"><ColorMatchGame /></TabsContent>
          <TabsContent value="word"><WordScrambleGame /></TabsContent>
          <TabsContent value="reaction"><ReactionTimeGame /></TabsContent>
          <TabsContent value="yoga"><YogaBreathGame /></TabsContent>
          <TabsContent value="eyes"><EyeRelaxGame /></TabsContent>
          <TabsContent value="brain"><BrainPuzzleGame /></TabsContent>
          <TabsContent value="walk"><MindfulWalkGame /></TabsContent>
        </Tabs>
      </div>
    </section>
  );
};