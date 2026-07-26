import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hoverState, setHoverState] = useState("default");
  const [hoverText, setHoverText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Position of core cursor dot
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring settings for the lagging outer ring
  const ringX = useSpring(cursorX, { damping: 40, stiffness: 350 });
  const ringY = useSpring(cursorY, { damping: 40, stiffness: 350 });

  useEffect(() => {
    // Check if the device is mobile/touch-only
    const checkDevice = () => {
      const touchCapable =
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(hover: none)").matches;
      setIsMobile(touchCapable);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (isMobile) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Track cursor hovers
    const handleMouseOver = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        const type = target.getAttribute("data-cursor");
        setHoverState(type || "hover");
        const text = target.getAttribute("data-cursor-text");
        if (text) setHoverText(text);
      } else {
        const link = e.target.closest("a, button");
        if (link) {
          setHoverState("hover");
        } else {
          setHoverState("default");
          setHoverText("");
        }
      }
    };

    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible, isMobile]);

  if (isMobile) return null;

  // Variants for ring animation based on hover state
  const ringVariants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: "rgba(255, 93, 34, 0)",
      borderColor: "rgba(255, 93, 34, 0.4)",
      borderWidth: 1,
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(255, 93, 34, 0.1)",
      borderColor: "rgba(255, 93, 34, 0.8)",
      borderWidth: 1,
    },
    view: {
      width: 68,
      height: 68,
      backgroundColor: "rgba(16, 185, 129, 0.9)", // Green terminal look
      borderColor: "rgba(16, 185, 129, 1)",
      borderWidth: 0,
    },
    text: {
      width: 80,
      height: 80,
      backgroundColor: "rgba(255, 93, 34, 0.95)",
      borderColor: "rgba(255, 93, 34, 1)",
      borderWidth: 0,
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Inner Dot */}
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber-orange"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: isVisible ? 1 : 0,
        }}
      />
      {/* Lagging Ring */}
      <motion.div
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-[10px] font-mono font-bold tracking-tight text-dark-950 text-center"
        style={{
          x: ringX,
          y: ringY,
          opacity: isVisible ? 1 : 0,
        }}
        animate={hoverState}
        variants={ringVariants}
        transition={{ type: "spring", stiffness: 450, damping: 30 }}
      >
        {hoverState === "view" && <span>VIEW</span>}
        {hoverState === "text" && <span className="uppercase">{hoverText}</span>}
      </motion.div>
    </div>
  );
}
