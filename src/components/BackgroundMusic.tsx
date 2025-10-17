import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";

export const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Using a royalty-free lo-fi music URL (you can replace this with your own)
    audioRef.current = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <Button
      onClick={toggleMusic}
      size="icon"
      className="fixed bottom-24 right-8 z-50 h-14 w-14 rounded-full shadow-strong bg-gradient-to-br from-purple-500 to-pink-500 hover:scale-110 transition-transform"
    >
      {isPlaying ? (
        <Volume2 className="h-6 w-6 text-white" />
      ) : (
        <VolumeX className="h-6 w-6 text-white" />
      )}
    </Button>
  );
};
