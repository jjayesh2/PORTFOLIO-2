import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Clipboard, Check, Terminal, ExternalLink } from "lucide-react";
import { content } from "../data/content";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const { email, github, linkedin, leetcode } = content.personalInfo;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { name: "GITHUB", url: github, icon: GithubIcon, handle: "jjayesh2" },
    { name: "LINKEDIN", url: linkedin, icon: LinkedinIcon, handle: "jayeshjadhav11" },
    { name: "LEETCODE", url: leetcode, icon: Terminal, handle: "jayeshjadhav01" },
  ];

  return (
    <section
      id="contact"
      className="relative px-6 md:px-12 py-24 md:py-32 border-b border-neutral-900 overflow-hidden bg-dark-900/10"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
          <div className="space-y-4">
            <div className="font-mono text-xs text-cyber-orange tracking-widest font-bold">
              05 // ESTABLISH_COMMUNICATION
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-sans uppercase tracking-tight text-neutral-100 leading-none">
              CONNECT.EXE
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs text-neutral-500 leading-relaxed">
            Execute connection hooks to retrieve contact variables, open secure social channels, or initiate direct professional pipelines.
          </p>
        </div>

        {/* Asymmetric Terminal Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Terminal Box */}
          <div className="lg:col-span-7 bg-dark-900 border border-neutral-900 p-6 md:p-8 font-mono text-xs text-left relative overflow-hidden flex flex-col justify-between min-h-[350px]">
            <div className="absolute top-0 left-0 w-full h-1 bg-cyber-orange/60" />
            
            {/* Terminal Header */}
            <div className="flex justify-between items-center border-b border-neutral-900 pb-4 mb-6">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
              </div>
              <span className="text-[10px] text-neutral-600 font-bold">bash // session_manager</span>
            </div>

            {/* Terminal Screen Console */}
            <div className="space-y-4 flex-1">
              <div>
                <span className="text-neutral-500">guest@jayesh_portfolio:~$</span>{" "}
                <span className="text-neutral-200">./contact.sh</span>
              </div>
              
              <div className="text-neutral-400 space-y-1">
                <div>[status] resolving domain hosts... done</div>
                <div>[status] locating direct mail hook... ready</div>
              </div>

              {/* Interactive Email Copier */}
              <div className="p-4 bg-dark-950 border border-neutral-900/80 flex flex-col sm:flex-row justify-between sm:items-center gap-4 mt-6">
                <div>
                  <span className="text-[10px] text-neutral-600 block uppercase font-bold">DIRECT_EMAIL</span>
                  <span className="text-neutral-200 font-bold sm:text-sm break-all">{email}</span>
                </div>
                
                <button
                  onClick={copyEmail}
                  className="px-4 py-2 text-[10px] font-bold tracking-widest uppercase border border-neutral-800 bg-dark-900 hover:border-cyber-orange hover:text-neutral-100 transition-colors flex items-center gap-2 self-start sm:self-auto"
                  data-cursor="hover"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-cyber-emerald animate-pulse" />
                      COPIED_TO_CLIPBOARD
                    </>
                  ) : (
                    <>
                      <Clipboard className="h-3 w-3" />
                      COPY_EMAIL.TXT
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Terminal Bottom Info */}
            <div className="border-t border-neutral-900/60 pt-4 mt-8 flex justify-between items-center text-[10px] text-neutral-600">
              <span>HOST: SECURE // TLS_v1.3</span>
              <span>ESTABLISHED: MH_IN</span>
            </div>
          </div>

          {/* Right Column: Social Connection Link Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 border border-neutral-900 bg-dark-900/40 hover:bg-dark-900/70 hover:border-neutral-800 transition-all duration-300 flex items-center justify-between font-mono text-xs group"
                  data-cursor="hover"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="p-3 bg-dark-950 border border-neutral-900 text-neutral-400 group-hover:text-cyber-orange transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-neutral-500 font-bold block uppercase tracking-wider">{social.name}</span>
                      <span className="text-neutral-200 text-sm font-semibold block mt-0.5">{social.handle}</span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-neutral-600 group-hover:text-neutral-300 transition-colors" />
                </a>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
