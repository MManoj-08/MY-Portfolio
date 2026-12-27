// ============================================================
// PORTFOLIO DATA: edit this file to update the site.
// Save, then refresh the browser. No other file needs editing.
// ============================================================

const portfolioData = {
  // ---------------- PERSONAL INFO ----------------
  name: "M Manoj",
  firstName: "Manoj", // shown in the navbar
  tagline: "AI/ML engineer working on computer vision, biomedical signals and multi-agent systems",
  resumeLink: "M-Manoj-Resume.pdf",

  // ---------------- ABOUT ME ----------------
  about: {
    description: `I'm Manoj, an AI and Machine Learning engineering student from Bengaluru, now in my final year at BMS Institute of Technology and Management.

I enjoy both sides of building software: working out how AI can solve a problem, and turning that into something people can use. During my degree I've worked on projects in healthcare, retail, finance and research.

I spent six months as an AI Intern at FinArna Technologies, working on VITAL, a system that reads vital signs through a webcam to help prioritise patients. Outside the internship, I've built apps for grocery delivery, expense tracking and research reading.

After graduating in May 2027, I'm open to software, full-stack, data and AI/ML roles where I can work on products that solve practical problems.`,
    highlights: [
      { label: "Location", value: "Bengaluru, India" },
      { label: "College", value: "BMS Institute of Technology and Management" },
      { label: "Branch", value: "Artificial Intelligence and Machine Learning" },
      { label: "Year", value: "Final year, graduating May 2027" },
    ],
  },

  // ---------------- SKILLS ----------------
  // One panel per category. Icons: code, eye, layers, database, wrench
  // Logos are matched by name in script.js; a new name shows its initials.
  skills: [
    { category: "Languages", icon: "code", items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML & CSS"] },
    { category: "AI & Computer Vision", icon: "eye", items: ["OpenCV", "MediaPipe", "CrewAI", "NumPy", "SciPy"] },
    { category: "Full-Stack Web", icon: "layers", items: ["React", "Next.js", "Tailwind CSS", "Flask", "Prisma", "Zod"] },
    { category: "Databases & Cloud", icon: "database", items: ["PostgreSQL", "Neon", "Supabase", "Google Cloud"] },
    { category: "Developer Tools", icon: "wrench", items: ["Git", "GitHub Actions", "Docker", "pytest"] },
  ],

  // ---------------- EXPERIENCE ----------------
  experience: [
    {
      title: "AI Intern",
      place: "FinArna Technologies Private Limited, Bengaluru (Remote)",
      duration: "Feb 2026 – Aug 2026",
      points: [
        "Architected a three-agent CrewAI pipeline for the VITAL platform, keeping a deterministic clinical rules engine separate from LLM narration so acuity scores stay reproducible and auditable.",
        "Moved scoring to the rules engine after finding that raw LLM scores matched ground truth only 6.2% of the time.",
        "Integrated the agents with a real-time rPPG engine, measuring 3.8–3.9 BPM mean absolute error out-of-fold across 125 sessions from 75 subjects.",
        "Connected the agents to a read-only PostgreSQL database and multimodal OCR tools, with record retrieval in under 2 seconds.",
      ],
    },
  ],

  // ---------------- PROJECTS ----------------
  // Use "#" for a link you don't have.
  projects: [
    {
      title: "VITAL: Vision-Based Intelligent Triage",
      description:
        "Estimates heart rate, respiratory rate and HRV from facial video, checks signal quality, then uses a three-agent workflow to assign Emergency Severity Index levels and queue priority.",
      tags: ["Python", "Flask", "Next.js", "MediaPipe", "SciPy", "CrewAI"],
      liveLink: "#",
      codeLink: "https://github.com/MManoj-08/VITAL-Vision-Triage-Analytics-",
    },
    {
      title: "Kudla Santhe: Grocery Delivery",
      description:
        "Full-stack app for a Bengaluru grocery shop with an English/Kannada catalogue, delivery slots, UPI payments by per-order QR code, and an owner dashboard for sales, orders and stock.",
      tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
      liveLink: "#",
      codeLink: "https://github.com/MManoj-08/shop",
    },
    {
      title: "SmartSpend: Expense Tracker",
      description:
        "Personal finance app that reads paper receipts with a vision model, splits group bills and answers budgeting questions in a chat.",
      tags: ["Next.js", "Supabase", "Groq"],
      liveLink: "#",
      codeLink: "https://github.com/MManoj-08/Expense-Tracker-",
    },
    {
      title: "PaperToCode AI",
      description:
        "Research workspace that turns uploaded papers into structured cards, suggests research gaps and links them to project ideas.",
      tags: ["Next.js", "TypeScript", "Supabase", "Gemini"],
      liveLink: "#",
      codeLink: "https://github.com/MManoj-08/papertocode-ai",
    },
    {
      title: "Camera Noise Reduction",
      description:
        "Computer vision study comparing average and Gaussian filters on simulated low-light photos, measured by PSNR.",
      tags: ["Python", "OpenCV"],
      liveLink: "#",
      codeLink: "https://github.com/MManoj-08/computer-vision-",
    },
  ],

  // ---------------- CONTACT ----------------
  // Icons: github, linkedin, twitter, instagram, email, codepen, youtube
  contact: {
    email: "manoj044m@gmail.com",
    // Where the message form sends to, e.g. "https://formspree.io/f/abcdwxyz".
    // While this is empty, the form opens the visitor's own email app instead.
    formEndpoint: "",
    socialLinks: [
      { platform: "GitHub", url: "https://github.com/MManoj-08", icon: "github" },
      { platform: "LinkedIn", url: "https://linkedin.com/in/m-manoj", icon: "linkedin" },
    ],
  },

  // ---------------- THEME ----------------
  theme: {
    accentColor: "#c8ff00",
    accentColorDark: "#a8d900",
  },
};
