import { useCallback, useRef } from "react";

// Web Audio API-based confirmation sound (subtle chime ~200ms)
export const useConfirmationSound = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playSound = useCallback(async () => {
    try {
      // Create audio context on demand (browser requirement)
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      
      // Resume context if suspended (mobile browsers)
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      const now = ctx.currentTime;
      
      // Create oscillator for a soft chime
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      // Connect nodes
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      // Soft, pleasant frequency (G5 note - 784Hz)
      oscillator.frequency.setValueAtTime(784, now);
      oscillator.type = "sine";
      
      // Quick fade in and out for subtle effect (~200ms total)
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.15, now + 0.02); // Quick fade in
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2); // Smooth fade out
      
      oscillator.start(now);
      oscillator.stop(now + 0.2);
      
      return true;
    } catch (error) {
      console.log("Sound playback not available:", error);
      return false;
    }
  }, []);

  const triggerConfirmation = useCallback(async () => {
    // Try to play sound (will fail silently if not available)
    await playSound();
    
    // Trigger vibration if supported
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 300]);
    }
  }, [playSound]);

  return { playSound, triggerConfirmation };
};
