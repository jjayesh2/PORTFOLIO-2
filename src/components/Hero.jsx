import { useEffect, useState, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { content } from "../data/content";

export default function Hero() {
  const { name, role, summary } = content.personalInfo;
  const containerRef = useRef(null);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReduced(mediaQuery.matches);
  }, []);

  const { scrollY } = useScroll();
  
  // Parallax transform bindings
  const titleY = useTransform(scrollY, [0, 500], [0, 100]);
  const statsY = useTransform(scrollY, [0, 500], [0, 50]);
  const bgY = useTransform(scrollY, [0, 800], [0, -100]);

  // Magnetic cursor tracking for CTAs
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    if (isReduced) return;
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setBtnPos({ x: x * 0.35, y: y * 0.35 });
  };
  const handleMouseLeave = () => {
    setBtnPos({ x: 0, y: 0 });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] flex flex-col justify-center items-center px-6 md:px-12 pt-24 pb-16 overflow-hidden border-b border-neutral-900"
    >
      {/* Background Parallax Layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none select-none z-0"
        style={{ y: isReduced ? 0 : bgY }}
      >
        <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] bg-cyber-orange/[0.03] rounded-full filter blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[25vw] h-[25vw] bg-cyber-emerald/[0.02] rounded-full filter blur-[80px]" />
        
        {/* Subtle decorative grid */}
        <div 
          className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem]"
        />
      </motion.div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10">
        
        {/* Left Side: Name and Main Positioning Taglines */}
        <motion.div
          className="lg:col-span-8 space-y-6 text-left"
          style={{ y: isReduced ? 0 : titleY }}
        >
          <div className="inline-block px-3 py-1 bg-dark-800 border border-neutral-800 text-[10px] text-cyber-orange font-mono tracking-widest uppercase font-semibold">
            AVAILABLE_FOR_WORK_2026
          </div>

          <h1 className="text-[12vw] sm:text-[9vw] lg:text-[7.5vw] font-black leading-[0.9] tracking-tighter text-neutral-100 font-sans uppercase">
            {name.split(" ").map((word, i) => (
              <span key={i} className="block last:text-neutral-500">
                {word}
              </span>
            ))}
          </h1>

          <div className="max-w-xl space-y-4">
            <h2 className="text-xl md:text-2xl font-mono text-neutral-300 font-bold tracking-tight">
              &gt; {role}
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-400 font-mono">
              {summary}
            </p>
          </div>
        </motion.div>

        {/* Right Side: Editorial Monospace Meta Panel */}
        <motion.div
          className="lg:col-span-4 w-full lg:sticky lg:top-32 bg-dark-900 border border-neutral-900 p-6 md:p-8 font-mono text-xs space-y-6 text-left mt-8 lg:mt-0"
          style={{ y: isReduced ? 0 : statsY }}
        >
          <div className="border-b border-neutral-900 pb-3 flex justify-between items-center text-neutral-500 font-bold">
            <span>SYS_INFO_DUMP</span>
            <span className="text-[10px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded">V1.0</span>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-neutral-600 font-bold block mb-1">LOCALIZATION:</span>
              <span className="text-neutral-300 block">{content.personalInfo.location}</span>
            </div>
            <div>
              <span className="text-neutral-600 font-bold block mb-1">MAIN_STACKS:</span>
              <span className="text-neutral-300 block">JAVA // SPRING BOOT // REACT // DOCKER</span>
            </div>
            <div>
              <span className="text-neutral-600 font-bold block mb-1">INTERESTS:</span>
              <span className="text-neutral-300 block">SCALABLE ARCHITECTURE, AI/ML SYSTEMS</span>
            </div>
            <div>
              <span className="text-neutral-600 font-bold block mb-1">STATUS:</span>
              <span className="text-cyber-emerald font-bold block animate-pulse">ACTIVE_ENGAGEMENTS</span>
            </div>
          </div>

          <div className="border-t border-neutral-900 pt-4 flex gap-4 text-[10px] text-neutral-500">
            <span>PING: 14MS</span>
            <span>OS: WIN_x64</span>
            <span>PORT: 8080</span>
          </div>
        </motion.div>
      </div>

      {/* Asymmetric Bottom Section Trigger */}
      <div className="w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mt-16 lg:mt-24 z-10">
        
        {/* Magnetic CTA button */}
        <motion.a
          href="#projects"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{ x: btnPos.x, y: btnPos.y }}
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
          className="relative inline-flex items-center gap-4 bg-cyber-orange hover:bg-neutral-100 text-dark-950 px-8 py-5 font-bold tracking-widest text-xs uppercase cursor-pointer"
          data-cursor="view"
        >
          <span>VIEW WORK</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.a>

        {/* Dynamic decorative line */}
        <div className="hidden md:block flex-1 h-[1px] bg-neutral-900 mx-12 mb-5" />

        <div className="flex gap-8 text-[10px] font-mono text-neutral-600 text-left">
          <div>
            <span className="block text-neutral-400 font-bold">2+ YEARS</span>
            <span>SYSTEM_DEV</span>
          </div>
          <div>
            <span className="block text-neutral-400 font-bold">5 HACKATHONS</span>
            <span>ACHIEVEMENTS</span>
          </div>
          <div>
            <span className="block text-neutral-400 font-bold">ORACLE / AWS</span>
            <span>CREDENTIALS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
