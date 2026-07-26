import { motion } from "framer-motion";
import { Download, FileText, Calendar, ShieldCheck, Trophy, Landmark } from "lucide-react";
import { content } from "../data/content";

export default function Experience() {
  const { education, experience, certifications } = content;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="experience"
      className="relative px-6 md:px-12 py-24 md:py-32 border-b border-neutral-900 overflow-hidden bg-dark-900/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Heading and Resume CTA */}
        <div className="lg:col-span-4 text-left space-y-6 lg:sticky lg:top-32">
          <div className="space-y-4">
            <div className="font-mono text-xs text-cyber-orange tracking-widest font-bold">
              04 // TIMELINE_AUDIT
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-sans uppercase tracking-tight text-neutral-100 leading-none">
              EXPERIENCE
            </h2>
          </div>
          
          <p className="font-mono text-xs text-neutral-500 leading-relaxed max-w-sm">
            Auditing educational checkpoints, certification registries, and hackathon involvements.
          </p>

          {/* Resume PDF Action Button */}
          <div className="pt-6">
            <a
              href={certifications[0]?.url || "#"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-neutral-100 hover:bg-cyber-orange text-dark-950 px-6 py-4 font-bold tracking-widest text-xs uppercase transition-colors"
              data-cursor="hover"
            >
              <FileText className="h-4 w-4" />
              VIEW_FULL_CV.PDF
            </a>
          </div>
        </div>

        {/* Right Column: Academic + Professional Log */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="lg:col-span-8 space-y-12"
        >
          
          {/* Section: Academic Milestones */}
          <div className="space-y-6 text-left">
            <h3 className="font-mono text-xs text-neutral-500 font-bold border-b border-neutral-900 pb-2 uppercase tracking-widest flex items-center gap-2">
              <Landmark className="h-4 w-4 text-cyber-orange" />
              ACADEMIC_AUDIT_LOG
            </h3>
            
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.institution}
                  variants={rowVariants}
                  className="p-5 border border-neutral-900 bg-dark-900/40 relative font-mono text-xs"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
                    <span className="text-neutral-200 text-sm font-bold block">{edu.institution}</span>
                    <span className="text-neutral-500 font-semibold">{edu.period}</span>
                  </div>
                  
                  <div className="flex justify-between items-center gap-2 text-cyber-orange mb-3">
                    <span>&gt; {edu.degree}</span>
                    {edu.grade && <span className="px-2 py-0.5 bg-dark-950 text-neutral-400 border border-neutral-900">{edu.grade}</span>}
                  </div>

                  {edu.highlights.length > 0 && (
                    <ul className="space-y-1 text-neutral-400 list-disc list-inside mt-2 text-[11px] leading-relaxed">
                      {edu.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section: Involvement & Bootcamps */}
          <div className="space-y-6 text-left">
            <h3 className="font-mono text-xs text-neutral-500 font-bold border-b border-neutral-900 pb-2 uppercase tracking-widest flex items-center gap-2">
              <Trophy className="h-4 w-4 text-cyber-orange" />
              INVOLVEMENT_&_HACKATHONS
            </h3>

            <div className="space-y-6">
              {experience.map((exp) => (
                <motion.div
                  key={exp.title}
                  variants={rowVariants}
                  className="p-5 border border-neutral-900 bg-dark-900/40 font-mono text-xs"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
                    <span className="text-neutral-200 text-sm font-bold block">{exp.title}</span>
                    <span className="text-neutral-500">{exp.period}</span>
                  </div>
                  <div className="text-cyber-orange mb-3">&gt; {exp.organization}</div>
                  <p className="text-neutral-400 text-[11px] leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section: Certifications */}
          <div className="space-y-6 text-left">
            <h3 className="font-mono text-xs text-neutral-500 font-bold border-b border-neutral-900 pb-2 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-cyber-emerald" />
              VERIFIED_CREDENTIALS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.name}
                  variants={rowVariants}
                  className="p-5 border border-neutral-900 bg-dark-900/40 font-mono text-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] text-neutral-500 block uppercase tracking-wider">{cert.issuer}</span>
                    <span className="text-neutral-200 font-bold block leading-snug">{cert.name}</span>
                    <span className="text-neutral-600 block text-[10px]">{cert.period}</span>
                  </div>

                  <div className="pt-4 mt-4 border-t border-neutral-900/50">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyber-orange hover:text-neutral-100 transition-colors text-[10px] font-bold tracking-wider uppercase block"
                      data-cursor="hover"
                    >
                      VERIFY_CREDENTIAL_SHA &rarr;
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
