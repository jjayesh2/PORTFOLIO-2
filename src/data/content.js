export const content = {
  personalInfo: {
    name: "Jayesh Jadhav",
    role: "Java Full Stack Developer",
    email: "jayesh.jadhav.tech@gmail.com",
    phone: "7507943971",
    location: "Nashik, India",
    github: "https://github.com/jjayesh2",
    linkedin: "https://www.linkedin.com/in/jayeshjadhav11",
    leetcode: "https://leetcode.com/u/jayeshjadhav01/",
    summary: "Software engineer specializing in backend systems and scalable architecture. Proficient in Java, Spring Boot, and relational databases. Currently enhancing skills in machine learning and AI integration, leveraging extensive experience in full-stack development. Resolved complex project challenges under tight deadlines and swiftly adapted to new business processes, resulting in improved team efficiency and successful project delivery."
  },
  education: [
    {
      institution: "KVN Naik SPS' Loknete Gopinathji Munde Institute of Engineering Education & Research",
      degree: "Bachelor of Engineering (BE)",
      location: "Nashik",
      period: "Jul 2024 - Jun 2028",
      grade: "CGPA: 8.23",
      highlights: [
        "Collaborated on teams during hackathons and academic projects, achieving measurable outcomes such as improved project efficiency or successful solution delivery."
      ]
    },
    {
      institution: "PM SHRI Kendriya Vidyalaya, Artillery Centre Nasik Road Camp",
      degree: "10th Grade / Secondary Education",
      location: "Nashik",
      period: "Completed Jun 2023",
      grade: null,
      highlights: []
    }
  ],
  projects: [
    {
      id: "payguard",
      name: "PayGuard",
      tagline: "Real-Time Payment Fraud Detection System",
      period: "Aug 2023 - Present",
      role: "Lead Developer",
      tags: ["React", "Spring Boot", "Tailwind CSS", "H2 Database", "Docker", "Git", "Razorpay API", "Java"],
      problem: "Online payment systems suffer from spoofed confirmations, velocity attacks, and transaction tampering, creating significant financial risks for merchants.",
      approach: "Built a robust dual-layer detection system. Implemented HMAC-SHA256 signature verification for Razorpay webhooks to prevent spoofing, alongside a risk-scoring engine flagging velocity spikes (3+ orders within 60 seconds), anomalous IPs, and content tampering. Integrated a 30-second reconciliation scheduler using Spring Boot tasks.",
      outcome: "Successfully secured payments against tampering, automated flagging of high-risk transactions exceeding a 70-point threshold, and built a real-time admin monitoring dashboard using React and Recharts, packaged in Docker.",
      github: "https://github.com/jjayesh2",
      demo: "#"
    },
    {
      id: "catalyst-ai",
      name: "Catalyst AI",
      tagline: "Intelligent AI Assistant Platform",
      period: "Feb 2026 - Present",
      role: "Full Stack AI Developer",
      tags: ["React", "Node.js", "Python", "OpenAI API", "Tailwind CSS"],
      problem: "Chemical catalyst configurations require massive manual evaluation and calculation times, delaying experimental workflows and optimal enzyme/catalyst selections.",
      approach: "Engineered an AI-powered assistant utilizing Node.js, Python, and React. Created structured prompt pipelines with OpenAI API models to process chemistry and structural datasets, predicting performance variables under 3 seconds.",
      outcome: "Reduced manual configuration analysis time by 40% and successfully enabled automated evaluation of over 20+ catalyst/enzyme parameter profiles with an 85% query relevance accuracy.",
      github: "https://github.com/jjayesh2",
      demo: "#"
    },
    {
      id: "surakshachain",
      name: "SuRakshaChain",
      tagline: "Decentralized Supply Chain Verification",
      period: "Oct 2025 - Dec 2025",
      role: "Backend Engineer",
      tags: ["Java", "Spring Boot", "Ethereum", "Web3j", "PostgreSQL", "Docker"],
      problem: "Counterfeit items and untraceable supply steps plague manufacturing logistics, compromising consumer safety and brand integrity.",
      approach: "Designed a supply chain logging system backended by Spring Boot and Ethereum smart contracts. Tracked raw items through Web3j interfaces and written logs stored in a PostgreSQL database for fast analytical querying.",
      outcome: "Achieved tamper-proof ledger tracking from manufacture to end delivery, lowering tracing times to seconds and establishing full cryptographic trust.",
      github: "https://github.com/jjayesh2",
      demo: "#"
    },

  ],
  skills: {
    languages: ["Java", "C", "SQL", "PHP", "JavaScript", "Python"],
    frameworks: ["React", "Spring Boot", "Tailwind CSS", "Angular", "Bootstrap 5", "Hibernate"],
    databases: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase"],
    tools: ["Git", "GitHub", "MySQL Workbench", "Vercel", "VS Code", "IntelliJ IDEA", "GitLab", "Docker"],
    softSkills: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Time Management"],
    learning: ["Machine Learning", "LLM Fine-Tuning", "Kubernetes", "System Design Patterns"]
  },
  experience: [
    {
      title: "National Level Bootcamp Candidate",
      organization: "AICTE & Ministry of Education, Government of India",
      location: "India (Online/Hybrid)",
      period: "Selected - Oct 2024",
      description: "Recognized as one of the top candidates shortlisted nationwide for the bootcamp, engaging in intensive training on advanced technical frameworks and problem-solving methodologies."
    },
    {
      title: "Hackathon Competitor & Innovator",
      organization: "Various National Hackathons",
      location: "India",
      period: "2024 - Present",
      description: "Competed in 5 national-level hackathons, achieving finalist status in 2 competitions. Received certificates in project development, innovation, and technical problem-solving."
    }
  ],
  certifications: [
    {
      name: "Oracle Certified AI Foundations Associate",
      issuer: "Oracle",
      period: "Oct 2025 - Oct 2027",
      url: "https://drive.google.com/file/d/1e-jVdsX_B80dHU_K-U-0z9dXVXcOMJcK/view"
    },
    {
      name: "AWS - Solutions Architecture Job Simulation",
      issuer: "Forage",
      period: "2025",
      url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/pmMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRgw_pmMSL4QiQ9JCgE3W_68c546f6f3a12726372c45a3_17577"
    }
  ]
};
