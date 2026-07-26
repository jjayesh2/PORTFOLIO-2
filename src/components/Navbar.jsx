import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-mono border-b ${
          scrolled
            ? "bg-dark-950/80 backdrop-blur-md border-neutral-900 py-3"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Initials */}
          <a
            href="#"
            className="flex items-center gap-3 group text-sm font-bold tracking-widest text-neutral-100"
            data-cursor="hover"
          >
            <span className="bg-cyber-orange text-dark-950 px-2 py-0.5 font-extrabold transition-all group-hover:scale-105">
              JJ
            </span>
            <span className="hidden sm:inline-block font-sans text-[11px] tracking-[0.3em] text-neutral-400 group-hover:text-neutral-200 transition-colors">
              SYSTEMS_ENG
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-neutral-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative py-1 tracking-wider hover:text-neutral-100 transition-colors group"
                data-cursor="hover"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyber-orange transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Callouts */}
          <div className="hidden md:flex items-center gap-6">
            {/* System Status */}
            <div className="flex items-center gap-2 border border-neutral-800 px-3 py-1 bg-dark-800/50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-emerald opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyber-emerald"></span>
              </span>
              <span className="text-[10px] text-neutral-400 tracking-wider font-semibold uppercase">
                SYS_ONLINE
              </span>
            </div>
            {/* Resume button */}
            <a
              href="#contact"
              className="text-xs text-cyber-orange border border-cyber-orange/20 hover:border-cyber-orange bg-cyber-orange/5 hover:bg-cyber-orange/10 px-4 py-1.5 font-bold tracking-wider transition-all flex items-center gap-1.5"
              data-cursor="hover"
            >
              HIRE.EXE
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-300 hover:text-neutral-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[52px] z-40 bg-dark-950/95 backdrop-blur-lg border-b border-neutral-900 md:hidden font-mono"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-8 text-sm tracking-widest text-neutral-400">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="hover:text-neutral-100 transition-colors uppercase py-2 text-lg font-bold border-b border-transparent hover:border-cyber-orange w-2/3 text-center"
                >
                  {link.label}
                </a>
              ))}
              
              <div className="flex flex-col items-center gap-4 mt-8">
                {/* System Status Mobile */}
                <div className="flex items-center gap-2 border border-neutral-800 px-4 py-1.5 bg-dark-850">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyber-emerald animate-pulse"></span>
                  <span className="text-[10px] text-neutral-400 tracking-wider">
                    SYS_ONLINE
                  </span>
                </div>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-cyber-orange border border-cyber-orange/20 px-6 py-2.5 bg-cyber-orange/5 font-bold tracking-widest flex items-center gap-2"
                >
                  HIRE.EXE
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
