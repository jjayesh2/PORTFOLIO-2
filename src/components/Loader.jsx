import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHARS = "01XYZ@#$%-+=_&*[]{}|;:<>?";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [scrambledName, setScrambledName] = useState("");
  const targetName = "JAYESH JADHAV";
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    if (mediaQuery.matches) {
      setProgress(100);
      setScrambledName(targetName);
      const timer = setTimeout(() => onComplete(), 500);
      return () => clearTimeout(timer);
    }

    // Progress counter
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);
    
    const counterTimer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(counterTimer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(counterTimer);
  }, [onComplete]);

  // Scramble effect linked to progress
  useEffect(() => {
    if (prefersReducedMotion) return;

    let scrambleInterval;
    const nameLength = targetName.length;

    scrambleInterval = setInterval(() => {
      // Calculate how many characters to reveal based on progress
      const revealedCount = Math.floor((progress / 100) * nameLength);
      
      let tempName = "";
      for (let i = 0; i < nameLength; i++) {
        if (i < revealedCount) {
          tempName += targetName[i];
        } else if (targetName[i] === " ") {
          tempName += " ";
        } else {
          // Add a random char
          tempName += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      setScrambledName(tempName);

      if (progress >= 100) {
        setScrambledName(targetName);
        clearInterval(scrambleInterval);
        
        // Wait brief moment before finishing loader
        const finishTimer = setTimeout(() => {
          onComplete();
        }, 400);
        return () => clearTimeout(finishTimer);
      }
    }, 45);

    return () => clearInterval(scrambleInterval);
  }, [progress, prefersReducedMotion, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-between bg-dark-950 p-8 font-mono"
      exit={{ 
        y: "-100%", 
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      {/* Noise background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,93,34,0.02)_0%,transparent_100%)] pointer-events-none" />
      
      {/* Header Info */}
      <div className="w-full max-w-6xl flex justify-between text-xs text-neutral-600">
        <div>SYS.INIT // CORE_v1.0.3</div>
        <div>NASHIK_IN // MH_2026</div>
      </div>

      {/* Main Scramble Name and Loader */}
      <div className="flex flex-col items-center select-none z-10">
        <div className="text-3xl md:text-5xl lg:text-7xl font-extrabold tracking-widest font-sans uppercase mb-4 text-neutral-100 min-h-[48px] md:min-h-[72px]">
          {scrambledName}
        </div>
        <div className="text-xs tracking-[0.25em] text-cyber-orange mb-8 font-mono">
          JAVA FULL STACK & AI SYSTEMS ENGINEER
        </div>
        
        {/* Progress Bar */}
        <div className="w-48 h-[1px] bg-neutral-900 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-cyber-orange"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="w-full max-w-6xl flex justify-between items-end z-10">
        <div className="text-left text-xs space-y-1 text-neutral-500 font-mono">
          <div>&gt; INITIALIZING MODULES...</div>
          <div>&gt; PORT: 2026 // CONNECTED</div>
        </div>
        <div className="text-right text-4xl font-extrabold text-neutral-300 font-mono">
          {Math.floor(progress)}%
        </div>
      </div>
    </motion.div>
  );
}
