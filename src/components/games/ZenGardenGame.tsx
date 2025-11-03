import { useState } from "react";
import { Card } from "@/components/ui/card";

export const ZenGardenGame = () => {
  const [sand, setSand] = useState<{ x: number; y: number }[]>([]);

  const handleDraw = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSand([...sand, { x, y }]);
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Zen Garden 🪨</h3>
      <div
        className="w-full h-64 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900 dark:to-amber-800 rounded-lg relative overflow-hidden cursor-crosshair"
        onMouseMove={(e) => e.buttons === 1 && handleDraw(e)}
        onClick={handleDraw}
        role="application"
        aria-label="Draw in the zen garden"
      >
        {sand.map((point, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-amber-400 dark:bg-amber-600 rounded-full"
            style={{ left: point.x - 4, top: point.y - 4 }}
          />
        ))}
      </div>
      <button
        onClick={() => setSand([])}
        className="mt-4 w-full px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors"
      >
        Clear Garden
      </button>
    </Card>
  );
};