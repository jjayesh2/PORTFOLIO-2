import { motion } from "framer-motion";
import { content } from "../data/content";

export default function Skills() {
  const { languages, frameworks, databases, tools, softSkills, learning } = content.skills;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
    },
  };

  const skillGroups = [
    { title: "LANGUAGES", items: languages, color: "text-cyber-orange" },
    { title: "FRAMEWORKS & LIBS", items: frameworks, color: "text-neutral-200" },
    { title: "DATABASES & ORMS", items: databases, color: "text-cyber-emerald" },
    { title: "TOOLS & DEV ENVIRONMENT", items: tools, color: "text-neutral-400" },
    { title: "SOFT SKILLS", items: softSkills, color: "text-neutral-500" },
  ];

  return (
    <section
      id="skills"
      className="relative px-6 md:px-12 py-24 md:py-32 border-b border-neutral-900 overflow-hidden bg-dark-900/20"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
          <div className="space-y-4">
            <div className="font-mono text-xs text-cyber-orange tracking-widest font-bold">
              02 // SYSTEM_CAPABILITIES
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-sans uppercase tracking-tight text-neutral-100 leading-none">
              TECH STACK
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs text-neutral-500 leading-relaxed">
            A comprehensive overview of language proficiencies, frameworks, cloud tooling, database clusters, and ongoing technological exploration.
          </p>
        </div>

        {/* Asymmetric Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              variants={itemVariants}
              className={`p-6 border border-neutral-900 bg-dark-900/60 flex flex-col justify-between font-mono space-y-6 ${
                idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex justify-between items-center border-b border-neutral-900 pb-3 mb-4">
                  <span className="text-xs text-neutral-500 font-bold">{group.title}</span>
                  <span className="text-[10px] text-neutral-600">SYS_MODULE_{idx + 1}</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs border border-neutral-900 bg-dark-950 text-neutral-300 hover:border-cyber-orange/45 hover:text-neutral-100 transition-colors"
                      data-cursor="hover"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[10px] text-neutral-600 flex justify-between pt-4 border-t border-neutral-900/50">
                <span>COMPILED: OK</span>
                <span>STATUS: VERIFIED</span>
              </div>
            </motion.div>
          ))}

          {/* Currently Learning Panel (Takes remaining columns if dynamic, here we highlight it) */}
          <motion.div
            variants={itemVariants}
            className="p-6 border border-cyber-orange/10 bg-cyber-orange/[0.01] flex flex-col justify-between font-mono space-y-6 md:col-span-2 lg:col-span-2"
          >
            <div>
              <div className="flex justify-between items-center border-b border-neutral-900 pb-3 mb-4">
                <span className="text-xs text-cyber-orange font-bold">CURRENTLY EXPLORING / LEARNING</span>
                <span className="text-[10px] text-cyber-orange/50">SYS_LEARNING_THREAD</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {learning.map((item, idx) => (
                  <div
                    key={item}
                    className="p-4 border border-neutral-900 bg-dark-950/80 flex items-start gap-3 hover:border-cyber-orange/20 transition-colors"
                  >
                    <span className="text-cyber-orange font-bold">0{idx + 1}.</span>
                    <div>
                      <span className="text-xs text-neutral-200 block font-bold">{item}</span>
                      <span className="text-[10px] text-neutral-500">Integrating into developmental workflows.</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[10px] text-cyber-orange/70 flex justify-between pt-4 border-t border-neutral-900/50">
              <span>ACTIVE_COMPILATION: ON</span>
              <span>EST_PROMPT_SPEED: FAST</span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
