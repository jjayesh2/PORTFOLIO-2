import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { content } from "../data/content";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Projects() {
  const { projects } = content;
  const [activeProject, setActiveProject] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section
      id="projects"
      className="relative px-6 md:px-12 py-24 md:py-32 border-b border-neutral-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
          <div className="space-y-4">
            <div className="font-mono text-xs text-cyber-orange tracking-widest font-bold">
              03 // RECENT_WORK
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-sans uppercase tracking-tight text-neutral-100 leading-none">
              CASE STUDIES
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs text-neutral-500 leading-relaxed">
            A selection of production-grade implementations spanning real-time webhook verifications, ML integrations, and secure architectures.
          </p>
        </div>

        {/* Asymmetric Case Study List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="space-y-12"
        >
          {projects.map((project, idx) => {
            const isExpanded = activeProject === project.id;
            
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="group border border-neutral-900 bg-dark-900/30 hover:border-neutral-800 transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual Accent Corner lines */}
                <div className="absolute top-0 left-0 w-2 h-[1px] bg-cyber-orange/40" />
                <div className="absolute top-0 left-0 w-[1px] h-2 bg-cyber-orange/40" />

                <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Core Info & Headline */}
                  <div className="lg:col-span-5 text-left space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-cyber-orange font-bold">
                        0{idx + 1}. PROJECT_LOG
                      </span>
                      <span className="font-mono text-[10px] text-neutral-600">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-extrabold font-sans uppercase tracking-tight text-neutral-100">
                      {project.name}
                    </h3>
                    
                    <p className="font-mono text-xs text-neutral-400 font-semibold leading-relaxed">
                      &gt; {project.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[10px] font-mono border border-neutral-800/80 bg-dark-950 text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expand Detail Trigger */}
                    <div className="pt-6">
                      <button
                        onClick={() => setActiveProject(isExpanded ? null : project.id)}
                        className="font-mono text-xs text-cyber-orange hover:text-neutral-100 transition-colors flex items-center gap-2 font-bold tracking-wider"
                        data-cursor="hover"
                      >
                        {isExpanded ? "COLLAPSE LOG [-]" : "EXPAND METHODOLOGY [+]"}
                        <ArrowRight className={`h-3.5 w-3.5 transition-transform duration-300 ${isExpanded ? "rotate-90 text-neutral-100" : ""}`} />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Problem-Approach-Outcome Overview */}
                  <div className="lg:col-span-7 text-left space-y-6">
                    <div className="font-mono text-xs space-y-4">
                      <div>
                        <span className="text-neutral-600 block font-bold uppercase mb-1">THE_CHALLENGE</span>
                        <p className="text-neutral-300 text-sm leading-relaxed">{project.problem}</p>
                      </div>

                      {/* Expandable Technical Methodology Section */}
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: isExpanded ? "auto" : 0,
                          opacity: isExpanded ? 1 : 0
                        }}
                        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                        className="overflow-hidden space-y-4"
                      >
                        <div className="border-t border-neutral-900/60 pt-4">
                          <span className="text-cyber-orange block font-bold uppercase mb-1">DEVELOPMENTAL_APPROACH</span>
                          <p className="text-neutral-400 text-sm leading-relaxed">{project.approach}</p>
                        </div>
                        <div className="border-t border-neutral-900/60 pt-4">
                          <span className="text-cyber-emerald block font-bold uppercase mb-1">VERIFIABLE_OUTCOME</span>
                          <p className="text-neutral-400 text-sm leading-relaxed">{project.outcome}</p>
                        </div>
                      </motion.div>
                    </div>

                    {/* Project CTA Links */}
                    <div className="flex gap-4 pt-4 border-t border-neutral-900/30">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-neutral-400 hover:text-neutral-100 border border-neutral-800 bg-dark-950 px-4 py-2 flex items-center gap-2 transition-colors"
                        data-cursor="hover"
                      >
                        <GithubIcon className="h-4 w-4" />
                        REPOSITORY.TXT
                      </a>
                      {project.demo !== "#" && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono text-cyber-orange hover:text-neutral-100 border border-cyber-orange/10 bg-cyber-orange/[0.02] px-4 py-2 flex items-center gap-2 transition-colors"
                          data-cursor="hover"
                        >
                          <ExternalLink className="h-4 w-4" />
                          LAUNCH_INST.EXE
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
