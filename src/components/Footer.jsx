import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { content } from "../data/content";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const formatted = new Intl.DateTimeFormat("en-US", options).format(new Date());
      setTime(formatted + " IST");
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative px-6 md:px-12 py-12 border-t border-neutral-900 font-mono text-[10px] text-neutral-500 overflow-hidden bg-dark-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Credits */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
          <span>&copy; {new Date().getFullYear()} JAYESH JADHAV.</span>
          <span className="hidden md:inline text-neutral-800">|</span>
          <span>HAND-DESIGNED & SYSTEM-COMPILE</span>
        </div>

        {/* Center: Live Local Ticker */}
        <div className="flex items-center gap-2 border border-neutral-900 bg-dark-900 px-3 py-1 text-neutral-400">
          <span className="h-1.5 w-1.5 rounded-full bg-cyber-orange animate-pulse"></span>
          <span>LOC_TIME: {time}</span>
        </div>

        {/* Right Side: Back to Top trigger */}
        <div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-neutral-400 hover:text-cyber-orange transition-colors font-bold uppercase"
            data-cursor="hover"
            aria-label="Back to top"
          >
            <span>SCROLL_TO_TOP</span>
            <div className="p-1.5 bg-dark-900 border border-neutral-800 hover:border-cyber-orange/40 transition-colors">
              <ArrowUp className="h-3 w-3" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
