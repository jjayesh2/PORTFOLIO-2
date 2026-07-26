import { motion } from "framer-motion";
import { content } from "../data/content";

export default function About() {
  const { summary } = content.personalInfo;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section
      id="about"
      className="relative px-6 md:px-12 py-24 md:py-32 border-b border-neutral-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        
        {/* Left Side: Numeric Section Index & Big Font Title */}
        <div className="lg:col-span-4 text-left space-y-4">
          <div className="font-mono text-xs text-cyber-orange tracking-widest font-bold">
            01 // PROFILE_NARRATIVE
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-sans uppercase tracking-tight text-neutral-100 leading-none">
            ENGINEERING <br className="hidden md:inline" />
            WITH PURPOSE.
          </h2>
          <div className="w-12 h-[2px] bg-cyber-orange mt-6" />
        </div>

        {/* Right Side: Two-column Narrative Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-left font-mono text-sm leading-relaxed"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-neutral-300 font-bold text-base leading-snug">
              &gt; I design and implement robust, highly performant backends, bridging systems engineering with intelligent integrations.
            </p>
            <p className="text-neutral-400">
              My engineering philosophy revolves around simplicity, performance, and scalability. Whether building real-time payment audit trails or configuring containerized pipelines, I ensure every line of code meets production integrity standards.
            </p>
            <p className="text-neutral-400">
              Currently pursuing my BE in Nashik, I divide my time between academic engineering, active open-source contributions, and competing in national-level hackathons.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6 bg-dark-900 border border-neutral-900 p-6 md:p-8">
            <div className="text-xs text-neutral-500 font-bold border-b border-neutral-900 pb-2 uppercase">
              CURRENT_LOGICAL_TARGETS
            </div>
            
            <ul className="space-y-4 text-xs">
              <li>
                <span className="text-cyber-orange block font-bold mb-1">&gt; SCALABLE ARCHITECTURE</span>
                <span className="text-neutral-400">Developing low-latency pipelines, thread-safe task schedules, and secure API gateways.</span>
              </li>
              <li>
                <span className="text-cyber-orange block font-bold mb-1">&gt; INTELLIGENT WRAPPERS</span>
                <span className="text-neutral-400">Integrating deep neural inference checkpoints and structured OpenAI prompt pipelines into enterprise stacks.</span>
              </li>
              <li>
                <span className="text-cyber-orange block font-bold mb-1">&gt; SECURE SYSTEM LEDGERS</span>
                <span className="text-neutral-400">Utilizing secure SHA signature handshakes, webhook audits, and decentralization vectors.</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
