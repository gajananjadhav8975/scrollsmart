import { useEffect, useState } from "react";
import { Instagram, MessageCircle, Camera } from "lucide-react";

interface FloatingIcon {
  id: number;
  Icon: any;
  x: number;
  y: number;
  speed: number;
  opacity: number;
}

export const FloatingSocialIcons = () => {
  const [icons, setIcons] = useState<FloatingIcon[]>([]);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const iconTypes = [Instagram, MessageCircle, Camera, MessageCircle];
    const initialIcons: FloatingIcon[] = [];

    for (let i = 0; i < 8; i++) {
      initialIcons.push({
        id: i,
        Icon: iconTypes[Math.floor(Math.random() * iconTypes.length)],
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        speed: Math.random() * 0.5 + 0.2,
        opacity: 0.3,
      });
    }

    setIcons(initialIcons);

    let scrollTimeout: NodeJS.Timeout;
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsScrolling(false), 150);
    };

    window.addEventListener("scroll", handleScroll);

    const animateIcons = () => {
      setIcons((prevIcons) =>
        prevIcons.map((icon) => ({
          ...icon,
          y: icon.y - icon.speed,
          opacity: isScrolling ? 0 : 0.3,
          // Reset position when icon goes off screen
          ...(icon.y < -50 && {
            y: window.innerHeight + 50,
            x: Math.random() * window.innerWidth,
          }),
        }))
      );
      requestAnimationFrame(animateIcons);
    };

    animateIcons();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [isScrolling]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {icons.map((icon) => {
        const Icon = icon.Icon;
        return (
          <div
            key={icon.id}
            className="absolute transition-opacity duration-300"
            style={{
              left: `${icon.x}px`,
              top: `${icon.y}px`,
              opacity: icon.opacity,
            }}
          >
            <Icon className="w-12 h-12 text-primary/40" />
          </div>
        );
      })}
    </div>
  );
};
