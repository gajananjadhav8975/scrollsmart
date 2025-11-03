import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const MazeDrawGame = () => {
  const [path, setPath] = useState<{ x: number; y: number }[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleStart = () => {
    setPath([]);
    setIsDrawing(true);
  };

  const handleDraw = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDrawing) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPath([...path, { x, y }]);
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Maze Draw 🌀</h3>
      <div
        className="w-full h-64 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 rounded-lg relative overflow-hidden cursor-crosshair border-2 border-primary"
        onMouseMove={(e) => e.buttons === 1 && handleDraw(e)}
        onMouseDown={handleStart}
        role="application"
        aria-label="Draw your maze path"
      >
        <svg className="absolute inset-0 w-full h-full">
          <path
            d={path.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')}
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            className="text-primary"
          />
        </svg>
      </div>
      <Button onClick={() => setPath([])} className="w-full mt-4">Clear Path</Button>
    </Card>
  );
};