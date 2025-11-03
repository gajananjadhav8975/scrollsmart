import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ColorMatchGame } from "./games/ColorMatchGame";
import { SimonSaysGame } from "./games/SimonSaysGame";
import { ZenGardenGame } from "./games/ZenGardenGame";
import { WordScrambleGame } from "./games/WordScrambleGame";
import { PatternMemoryGame } from "./games/PatternMemoryGame";
import { BubblePopGame } from "./games/BubblePopGame";
import { NumberGuessGame } from "./games/NumberGuessGame";
import { ReactionTimeGame } from "./games/ReactionTimeGame";
import { TapCounterGame } from "./games/TapCounterGame";
import { MazeDrawGame } from "./games/MazeDrawGame";

export const GamesHub = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Mind-Fresh Games 🎮
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Take a break and relax with these mindful mini-games
        </p>

        <Tabs defaultValue="color" className="w-full">
          <TabsList className="grid grid-cols-5 gap-2 h-auto mb-8 bg-card/50 p-2">
            <TabsTrigger value="color">Color</TabsTrigger>
            <TabsTrigger value="simon">Simon</TabsTrigger>
            <TabsTrigger value="zen">Zen</TabsTrigger>
            <TabsTrigger value="word">Word</TabsTrigger>
            <TabsTrigger value="pattern">Pattern</TabsTrigger>
          </TabsList>
          <TabsList className="grid grid-cols-5 gap-2 h-auto mb-8 bg-card/50 p-2">
            <TabsTrigger value="bubble">Bubble</TabsTrigger>
            <TabsTrigger value="number">Number</TabsTrigger>
            <TabsTrigger value="reaction">Reaction</TabsTrigger>
            <TabsTrigger value="tap">Tap</TabsTrigger>
            <TabsTrigger value="maze">Maze</TabsTrigger>
          </TabsList>

          <TabsContent value="color"><ColorMatchGame /></TabsContent>
          <TabsContent value="simon"><SimonSaysGame /></TabsContent>
          <TabsContent value="zen"><ZenGardenGame /></TabsContent>
          <TabsContent value="word"><WordScrambleGame /></TabsContent>
          <TabsContent value="pattern"><PatternMemoryGame /></TabsContent>
          <TabsContent value="bubble"><BubblePopGame /></TabsContent>
          <TabsContent value="number"><NumberGuessGame /></TabsContent>
          <TabsContent value="reaction"><ReactionTimeGame /></TabsContent>
          <TabsContent value="tap"><TapCounterGame /></TabsContent>
          <TabsContent value="maze"><MazeDrawGame /></TabsContent>
        </Tabs>
      </div>
    </section>
  );
};