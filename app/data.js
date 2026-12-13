// All portfolio content lives here. Edit this file to change text, links, projects and skills.

export const site = {
  title: "Renjith M Portfolio v2",
  description:
    "A dark, single-page portfolio for Renjith M, Senior UI/UX Designer: Webflow and Framer templates, client websites and mobile app screens.",
};

export const profile = {
  name: "Renjith M",
  role: "Senior UI/UX Designer",
  avatar: "/img/renjith-avatar-2.webp",
  location: "Based in Palakkad, Kerala",
  reach: "Working worldwide",
  intro:
    "Senior UI/UX designer with 7+ years of experience. I design Webflow and Framer templates, client websites and mobile app screens, from wireframes to developer-ready handoff.",
  email: "renjith95m@gmail.com",
  phone: "+91 90481 59678",
  phoneHref: "tel:+919048159678",
  resume: "/Renjith-M-Resume.pdf",
  copyright: "© 2026 Renjith M",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/renjith-m" },
  { name: "Behance", href: "https://www.behance.net/renjithm" },
];

export const nav = [
  { label: "Experience", hoverLabel: "Experience", href: "#experience" },
  { label: "Skills", hoverLabel: "Skills", href: "#skills" },
  { label: "Case study", hoverLabel: "Case study", href: "#work" },
];

export const hero = {
  headline: ["Design that feels", "effortless, built to ship"],
  cta: { label: "See selected work", href: "#work" },
};

// Scroll-zoom gallery: 3 columns, items 1-3 on the top row, 4-6 on the bottom row.
export const gallery = [
  { src: "/img/lumoflow-thumb.webp", alt: "LumoFlow Webflow template", href: "https://lumoflow-template.webflow.io/home" },
  { src: "/img/be-secureflow.webp", alt: "SecureFlow on Behance", href: "https://www.behance.net/gallery/259745585/SecureFlow-Cybersecurity-Webflow-Template" },
  { src: "/img/desk-mockup.webp", alt: "Desktop workspace mockup", href: "#work" },
  { src: "/img/mac-mockup.webp", alt: "Floating laptop mockup", href: "#work" },
  { src: "/img/ipad-mockup.webp", alt: "Tablet with keyboard mockup", href: "#work" },
  { src: "/img/phone-mockup.webp", alt: "Floating phone mockup", href: "#work" },
];

export const ticker = [
  "Product Design",
  "Data-driven Design",
  "Design Systems",
  "Prototyping",
  "AI Workflows",
  "Interaction Design",
  "Figma to Code",
  "UX Research",
];

export const experienceSection = {
  title: ["Professional", "experience"],
  text: "Senior UI/UX Designer with 7+ years of experience in Webflow and Framer templates, client websites, mobile app screens and brand assets. Strong in Figma design systems, responsive web design and developer-ready handoff.",
  cta: { label: "Download CV", href: "/Renjith-M-Resume.pdf", external: true },
};

// `summary` is kept for reference; the design shows company, dates and role only.
export const experience = [
  {
    company: "VictorFlow, Coimbatore",
    period: "Jan 2026 – Present",
    role: "Senior UI/UX Designer",
    summary:
      "Owned design of 20+ Webflow and Framer templates and 5+ client websites, reviewed work from 3+ designers and ran design QA on every build.",
  },
  {
    company: "VictorFlow, Coimbatore",
    period: "Jan 2024 – Dec 2025",
    role: "Web Designer",
    summary:
      "Designed responsive Webflow and Framer templates and Figma component libraries, cutting repeat design effort by ~30% and dev revisions by ~20%.",
  },
  {
    company: "VictorFlow, Coimbatore",
    period: "Jan 2021 – Dec 2023",
    role: "Graphic & UI Designer",
    summary:
      "Designed 30+ social media creatives, device and print mockups, dashboards and mobile app UI kits in Figma.",
  },
  {
    company: "Cyberspace Builder, Coimbatore",
    period: "Aug 2018 – Dec 2020",
    role: "Graphic Designer",
    summary:
      "Designed 20+ business card, resume, greeting card and invoice templates, plus printable planners.",
  },
];

export const casesSection = { title: "Cases" };

// Projects with `featured: true` appear in the Cases grid.
export const projects = [
  { id: "bitflow", name: "BitFlow", category: "Crypto & blockchain", platform: "Webflow", href: "https://bitflow-template.webflow.io/home", image: "/img/bitflow-thumb.webp", featured: true },
  { id: "glowflow", name: "GlowFlow", category: "Skincare ecommerce", platform: "Webflow", href: "https://glowflow-template.webflow.io/home", image: "/img/glowflow-thumb.webp", featured: true },
  { id: "healiflow", name: "HealiFlow", category: "Healthcare", platform: "Webflow", href: "https://healiflow-template.webflow.io/home", image: "/img/healiflow-thumb.webp", featured: true },
  { id: "lumoflow", name: "LumoFlow", category: "Creative agency", platform: "Webflow", href: "https://lumoflow-template.webflow.io/home", image: "/img/lumoflow-thumb.webp" },
  { id: "voltsflow", name: "VoltsFlow", category: "Electrical services", platform: "Webflow", href: "https://voltsflow-template.webflow.io/home", image: "/img/voltsflow-thumb.webp" },
  { id: "industryflow", name: "IndustryFlow", category: "Manufacturing", platform: "Webflow", href: "https://industryflow-template.webflow.io/home", image: "/img/industryflow-thumb.webp" },
  { id: "rooflow", name: "RooFlow", category: "Roofing services", platform: "Webflow", href: "https://rooflow-template.webflow.io/home", image: "/img/rooflow-thumb.webp" },
];

export const skillsSection = {
  title: "What I do",
  text: "I design user-centered websites, templates and app screens that solve real business problems, and hand them off ready to build.",
  cta: { label: "Get in touch", href: "#contact" },
};

export const skills = [
  { group: "UI/UX Design", items: ["UI/UX Design", "Web Design", "SaaS Design", "Mobile App UI", "Responsive Design", "Landing Pages"] },
  { group: "Research & UX", items: ["User Flows", "Wireframing", "Prototyping", "UX Research", "Usability Testing"] },
  { group: "Systems & Handoff", items: ["Design Systems", "Dashboard Design", "Interaction Design", "Design QA", "Developer Handoff"] },
  { group: "Brand & Visual", items: ["Brand & Graphic Design", "Illustration", "Motion Design"] },
];

export const tools = [
  { name: "Figma", logo: "/img/logos/figma.png" },
  { name: "Photoshop", logo: "/img/logos/photoshop.png" },
  { name: "Illustrator", logo: "/img/logos/illustrator.png" },
  { name: "Adobe XD", logo: "/img/logos/xd.svg" },
  { name: "Webflow", logo: "/img/logos/webflow.svg" },
  { name: "Framer", logo: "/img/logos/framer.png" },
  { name: "ChatGPT", logo: "/img/logos/chatgpt.png" },
  { name: "Claude", logo: "/img/logos/claude.png" },
  { name: "Lovable", logo: "/img/logos/lovable.png" },
];

export const contact = {
  title: ["Available for freelance", "and full-time work"],
  resumeLabel: "Resume",
  backToTop: "Back to top",
};
