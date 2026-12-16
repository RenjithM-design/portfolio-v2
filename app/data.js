// All portfolio content lives here. Edit this file to change text, links, projects and skills.

export const site = {
  title: "Renjith M Portfolio v2",
  description:
    "A dark, single-page portfolio for Renjith M, UI/UX & Graphic Designer: Webflow and Framer templates, client websites and mobile app screens.",
};

export const profile = {
  name: "Renjith M",
  role: "UI/UX & Graphic Designer",
  avatar: "/img/renjith-avatar-2.webp",
  // intro line under the hero, from the resume: current role, and first design role (Aug 2018)
  location: "Senior UI/UX Designer at VictorFlow",
  reach: "Designing since 2018",
  intro:
    "From client brief to developer-ready handoff, I design Webflow and Framer templates, client websites and mobile app screens that look polished and feel easy to use.",
  email: "renjith95m@gmail.com",
  phone: "+91 90481 59678",
  phoneHref: "tel:+919048159678",
  resume: "https://drive.google.com/file/d/13-ZjJl71mdKkoWTp0Zy_f40jBAXieoV3/view?usp=sharing",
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
  text: "7+ years at VictorFlow and Cyberspace Builder. I've shipped 20+ Webflow and Framer templates and 5+ client websites for brands like Grounded AI, RapidFort and Chillibreeze, and I work closely with developers so every build matches the design.",
  cta: { label: "Download CV", href: "https://drive.google.com/file/d/13-ZjJl71mdKkoWTp0Zy_f40jBAXieoV3/view?usp=sharing", external: true },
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

export const casesSection = { title: "Cases", cta: { label: "All cases", href: "/case" } };

// Case listing page (/case). Text from the v1 projects page.
export const casesPage = {
  title: ["Case", "studies"],
  text: "Webflow website templates I designed for crypto, agency, healthcare, beauty, electrical, manufacturing and roofing businesses.",
};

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
  text: "Strong in Figma design systems, responsive web and visual design, from user flows and wireframes to prototypes and design QA.",
};

// Skills and tools as listed on the resume
export const skills = [
  { group: "Web & UI", items: ["UI/UX Design", "UI Design", "Web Design", "SaaS Design", "Mobile App UI", "Responsive Design", "Landing Pages"] },
  { group: "UX", items: ["User Flows", "Wireframing", "Prototyping", "Interaction Design", "Dashboard Design", "UX Research", "Usability Testing"] },
  { group: "Visual & Brand", items: ["Brand & Graphic Design", "Social Media Design", "Illustration", "Motion Design", "Print Design"] },
  { group: "Design Systems", items: ["Component Libraries", "Variants", "Auto Layout", "Style Guides", "Typography"] },
  { group: "Collaboration", items: ["Design QA", "Design Reviews", "Developer Handoff", "Cross-Team Collaboration"] },
];

export const tools = [
  { name: "Figma", logo: "/img/logos/figma.png" },
  { name: "Framer", logo: "/img/logos/framer.png" },
  { name: "Photoshop", logo: "/img/logos/photoshop.png" },
  { name: "Illustrator", logo: "/img/logos/illustrator.png" },
  { name: "ChatGPT", logo: "/img/logos/chatgpt.png" },
  { name: "Claude", logo: "/img/logos/claude.png" },
  { name: "Gemini", logo: "/img/logos/gemini.svg" },
  { name: "Lovable", logo: "/img/logos/lovable.png" },
];

export const contact = {
  title: ["Available for freelance", "and full\u2011time work"],
  resumeLabel: "Resume",
  backToTop: "Back to top",
};


// Case study pages (/case/[id]). Content and images carried over from the v1 portfolio.
// `statement` and `statement2` are the large lines between sections.
export const caseStudies = {
  "bitflow": {
    "hero": "/img/bitflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Crypto & blockchain"
      },
      {
        "label": "Pages",
        "value": "8 pages + 5 utility"
      }
    ],
    "intro": "BitFlow is a Webflow website template I designed for crypto and blockchain brands: trading apps, wallets and portfolio tools that need to look secure, modern and easy to understand.",
    "challenge": "Crypto products ask people to trust them with their money. The website had to make security and credibility obvious within seconds, explain wallets, trading and data protection in simple words, and still give template buyers every page they need to launch: product, pricing, careers, blog and contact.",
    "statement": "Crypto products ask people to trust them with their money.",
    "stats": [
      {
        "value": "11",
        "label": "Sections on the home page"
      },
      {
        "value": "8",
        "label": "Main pages, Home to Blog"
      },
      {
        "value": "5",
        "label": "Utility pages, incl. style guide"
      },
      {
        "value": "3",
        "label": "Steps in the workflow story"
      }
    ],
    "process": [
      {
        "title": "Research & content planning",
        "text": "Studied how crypto and fintech sites build trust, then listed the content a crypto brand needs: product, security, pricing, proof and news."
      },
      {
        "title": "Information architecture",
        "text": "Planned eight main pages and five utility pages, and ordered the home page from promise to proof to pricing."
      },
      {
        "title": "Wireframing",
        "text": "Sketched each section in low fidelity in Figma to balance text, app screens and calls to action before any visual design."
      },
      {
        "title": "Visual design & components",
        "text": "Designed the deep-blue hero, glass 3D icons and light card sections, then turned them into reusable components with variants and auto layout."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Worked with the developers on the Webflow build and checked every page on desktop, tablet and mobile against the design."
      }
    ],
    "gallery": [
      "/img/bitflow-thumb.webp",
      "/img/bitflow-g1.webp",
      "/img/bitflow-ap1b.webp",
      "/img/bitflow-ap2b.webp"
    ],
    "approach": "A dark, deep-blue hero with a soft spotlight and glowing glass 3D objects sets a premium, secure mood. Feature, pricing and news sections switch to light sky-blue cards with generous spacing, while a black security band breaks the rhythm. Rounded corners, clean sans-serif type and bright blue buttons keep everything friendly and consistent. The goal was a site that feels as safe as a bank but as easy to use as a modern app, so every visual choice either builds trust or makes a feature simpler to understand.",
    "principles": [
      { title: "Colour", text: "Deep blue and black signal security and seriousness in the hero and security band, while light sky-blue sections lift the mood for features, pricing and news. Bright blue is kept only for buttons and links, so every action is easy to spot." },
      { title: "Typography", text: "A clean sans-serif with bold, short headlines and roomy body text keeps crypto terms readable. Wallets, trading and data protection are explained in plain words instead of jargon." },
      { title: "Layout & rhythm", text: "The home page moves from promise to proof to pricing. Dark and light sections alternate to separate each part of the story, and generous spacing stops data-heavy sections from feeling crowded." },
      { title: "Components & responsive", text: "Rounded cards, glass 3D icons, buttons and section blocks are Figma components with variants and auto layout. That made every page consistent and gave the developers a clear system to rebuild in Webflow on desktop, tablet and mobile." },
    ],
    "statement2": "BitFlow gives crypto teams a complete, responsive website they can launch quickly.",
    "wide": "/img/bitflow-ov.webp",
    "impact": "BitFlow gives crypto teams a complete, responsive website they can launch quickly. The shared components and style guide keep new pages consistent, and the clear structure makes a complex product feel simple for first-time visitors.",
    "results": [
      "Trust signals sit right after the hero: a 55,000+ believers badge, global investor partners and a clear security message.",
      "Real app screens, not abstract crypto art, show the product working, so features are easy to understand at a glance.",
      "Every page is built from one set of shared components, so buyers can change content and colours without breaking the layout."
    ],
    "conclusion": "BitFlow turns a complex, trust-heavy product into a calm, clear website. It shows how I work: understand the audience, design a consistent system, and stay close to development until the live site matches the design."
  },
  "glowflow": {
    "hero": "/img/glowflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Skincare & beauty"
      },
      {
        "label": "Pages",
        "value": "7 pages + 5 utility"
      }
    ],
    "intro": "GlowFlow is a Webflow ecommerce template I designed for skincare and beauty brands that sell products online and also take salon or spa bookings.",
    "challenge": "Beauty shoppers decide with their eyes. GlowFlow needed to feel premium and soft, show products beautifully, and combine a full shop with services and appointment booking, without the page feeling busy.",
    "statement": "Beauty shoppers decide with their eyes.",
    "stats": [
      {
        "value": "15",
        "label": "Sections on the home page"
      },
      {
        "value": "7",
        "label": "Main pages, incl. shop"
      },
      {
        "value": "6",
        "label": "Beauty services featured"
      },
      {
        "value": "4",
        "label": "Product categories on home"
      }
    ],
    "process": [
      {
        "title": "Research & content planning",
        "text": "Studied beauty and skincare stores and listed the essentials: categories, products, services, booking, reviews and news."
      },
      {
        "title": "Information architecture",
        "text": "Planned the shop, appointment and content pages, and ordered the home page from hero to categories, services and products."
      },
      {
        "title": "Wireframing",
        "text": "Sketched product grids and the services layout to give products room while keeping prices and buttons clear."
      },
      {
        "title": "Visual design & components",
        "text": "Designed the peach and deep maroon palette, decorative serif headings and pill-shaped service cards as reusable components."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Reviewed the Webflow ecommerce build, cart and booking flow on desktop, tablet and mobile."
      }
    ],
    "gallery": [
      "/img/glowflow-thumb.webp",
      "/img/glowflow-g1.webp",
      "/img/glowflow-ap1b.webp",
      "/img/glowflow-ap2b.webp"
    ],
    "approach": "Soft peach and cream backgrounds with deep maroon buttons create a warm, luxurious feel. A decorative serif gives headings an elegant beauty-brand voice, while clean product photography, thin borders and rounded pill cards keep the shop light and easy to browse. The goal was to make browsing feel like walking into a calm, premium beauty store, where products are the hero and booking a treatment is just as easy as adding to cart.",
    "principles": [
      { title: "Colour", text: "Soft peach and cream backgrounds give the products a warm, flattering setting. Deep maroon is saved for buttons, prices and key links, so the next step always stands out against the light palette." },
      { title: "Typography", text: "A decorative serif gives headings an elegant beauty-brand voice, paired with a simple sans for product names, prices and descriptions so shopping details stay clear." },
      { title: "Layout & rhythm", text: "The home page flows from hero to categories, services and products. Large product images get plenty of white space, and thin borders separate items without adding visual noise." },
      { title: "Components & responsive", text: "Product cards, rounded pill service cards and booking blocks are reusable components. They keep the shop and the services side consistent, and adapt cleanly from desktop grids to a single column on mobile." },
    ],
    "statement2": "GlowFlow gives beauty brands a ready online store with booking built in, so they can sell products and fill appointments from one site.",
    "wide": "/img/glowflow-ov.webp",
    "impact": "GlowFlow gives beauty brands a ready online store with booking built in, so they can sell products and fill appointments from one site.",
    "results": [
      "Large product photography on warm, soft backgrounds makes every product look premium.",
      "Categories, new arrivals and best sellers guide shoppers quickly from browsing to the cart.",
      "Services and booking sit beside the shop, so one site serves both product sales and salon visits."
    ],
    "conclusion": "GlowFlow shows how I combine an elegant brand mood with a practical ecommerce structure."
  },
  "healiflow": {
    "hero": "/img/healiflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Healthcare"
      },
      {
        "label": "Pages",
        "value": "8 pages + 5 utility"
      }
    ],
    "intro": "HealiFlow is a Webflow website template I designed for hospitals, clinics and doctors who need a calm, trustworthy site where patients can find care and book quickly.",
    "challenge": "Healthcare visitors are often worried and in a hurry. The site needed to build trust at once, explain specialties simply, and put appointment booking within reach on every screen, while still giving clinics pages for doctors, services, pricing and blog.",
    "statement": "Healthcare visitors are often worried and in a hurry.",
    "stats": [
      {
        "value": "15",
        "label": "Sections on the home page"
      },
      {
        "value": "8",
        "label": "Main pages, Home to Contact"
      },
      {
        "value": "3",
        "label": "Featured medical specialties"
      },
      {
        "value": "5",
        "label": "Utility pages, incl. style guide"
      }
    ],
    "process": [
      {
        "title": "Research & content planning",
        "text": "Reviewed clinic and hospital websites and listed what patients look for first: services, doctors, booking and reviews."
      },
      {
        "title": "Information architecture",
        "text": "Planned eight main pages and ordered the home page from trust to services, doctors, reviews and booking."
      },
      {
        "title": "Wireframing",
        "text": "Wireframed the hero, booking form and service cards to keep booking visible early on every screen size."
      },
      {
        "title": "Visual design & components",
        "text": "Chose a calm medical blue with clean sans type, arched photo frames and soft light-blue panels, built as reusable components."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Checked forms, cards and navigation on the built site across desktop, tablet and mobile."
      }
    ],
    "gallery": [
      "/img/healiflow-thumb.webp",
      "/img/healiflow-g1.webp",
      "/img/healiflow-ap1b.webp",
      "/img/healiflow-ap2b.webp"
    ],
    "approach": "A bright, friendly medical blue with white space keeps the site calm and clean. Arched photo frames and soft light-blue panels make the layout feel caring rather than clinical, and a geometric sans with strong headings keeps every message clear. The goal was to reassure worried visitors first, then make finding a doctor and booking an appointment the easiest thing on every screen.",
    "principles": [
      { title: "Colour", text: "A bright, friendly medical blue on plenty of white space feels clean and trustworthy without looking cold. Soft light-blue panels group related content and give the eye places to rest." },
      { title: "Typography", text: "A geometric sans with strong headings keeps messages short and clear. Body text stays simple and well spaced, so patients can scan specialties and services quickly." },
      { title: "Layout & rhythm", text: "The home page goes from trust to services, doctors, reviews and booking. The booking form sits right below the hero, and booking calls to action repeat through the page so the next step is never far away." },
      { title: "Components & responsive", text: "Arched photo frames, service cards, doctor cards and the booking form are shared components. They make the site feel caring rather than clinical, and keep booking easy to reach on tablet and mobile too." },
    ],
    "statement2": "HealiFlow helps clinics launch a professional, patient-friendly website with booking, doctors and services ready from day one.",
    "wide": "/img/healiflow-ov.webp",
    "impact": "HealiFlow helps clinics launch a professional, patient-friendly website with booking, doctors and services ready from day one.",
    "results": [
      "A booking form sits right under the hero, so patients can request an appointment without hunting for it.",
      "Specialties, doctors and patient reviews are presented in simple cards that are easy to scan.",
      "Repeated booking calls to action and a clear navigation keep the next step obvious on every page."
    ],
    "conclusion": "HealiFlow shows how I design for trust and speed: clear structure, calm visuals and the most important action always within reach."
  },
  "lumoflow": {
    "hero": "/img/lumoflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Creative agency"
      },
      {
        "label": "Pages",
        "value": "6 pages + 5 utility"
      }
    ],
    "intro": "LumoFlow is a Webflow website template I designed for digital agencies, creative studios, startups and B2B service teams that want their own brand to look as bold as the work they sell.",
    "challenge": "An agency site has to prove taste in the first screen and then turn that attention into enquiries. LumoFlow needed a striking, image-led look, room to show case studies and services in depth, and clear pricing and contact paths, all without feeling like a generic business theme.",
    "statement": "An agency site has to prove taste in the first screen and then turn that attention into enquiries.",
    "stats": [
      {
        "value": "14",
        "label": "Sections on the home page"
      },
      {
        "value": "6",
        "label": "Main pages, Home to Contact"
      },
      {
        "value": "5",
        "label": "Services cards with imagery"
      },
      {
        "value": "4",
        "label": "Steps in the process story"
      }
    ],
    "process": [
      {
        "title": "Research & positioning",
        "text": "Studied premium agency and studio sites and listed what buyers need: portfolio, services, process, pricing, FAQ and articles."
      },
      {
        "title": "Information architecture",
        "text": "Planned six main pages and five utility pages, and ordered the home page from bold promise to proof, offer and contact."
      },
      {
        "title": "Wireframing",
        "text": "Sketched the hero, portfolio grid and services layout in low fidelity to balance large imagery with readable text."
      },
      {
        "title": "Visual design & components",
        "text": "Created the electric violet palette, oversized serif display type and dark service cards, then built them as reusable components."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Reviewed the Webflow build, including background video and scroll interactions, on desktop, tablet and mobile."
      }
    ],
    "gallery": [
      "/img/lumoflow-thumb.webp",
      "/img/lumoflow-g1.webp",
      "/img/lumoflow-ap1b.webp",
      "/img/lumoflow-ap2b.webp"
    ],
    "approach": "Electric violet gradients and soft portrait photography set a confident, fashion-led mood. An elegant thin serif in uppercase carries the big headlines, while a friendly sans keeps body text easy to read. Black sections with a violet corner glow hold services and pricing, and light grey cards keep stats and partners calm. The goal was to give agencies a site that feels like part of their creative work, bold enough to be remembered but still clear about services, process and price.",
    "principles": [
      { title: "Colour", text: "Electric violet gradients carry the brand energy in the hero, while black sections with a violet corner glow hold services and pricing. Light grey cards calm down stats and partner logos." },
      { title: "Typography", text: "An elegant thin serif in uppercase gives the large headlines a fashion-led, editorial feel. A friendly sans handles body copy, so long service descriptions stay easy to read." },
      { title: "Layout & rhythm", text: "The home page follows the agency story from bold promise to proof, offer and contact. Full-bleed imagery and oversized type alternate with calmer text sections to keep a strong rhythm." },
      { title: "Components & responsive", text: "Portfolio tiles, service cards with imagery, process steps and pricing cards are reusable components. Buyers can restyle the whole site from a few colour and type settings, and the layout holds up on every screen size." },
    ],
    "statement2": "LumoFlow gives agencies a polished, story-driven website they can launch quickly and make their own, with every key page ready from portfolio to pricing.",
    "wide": "/img/lumoflow-ov.webp",
    "impact": "LumoFlow gives agencies a polished, story-driven website they can launch quickly and make their own, with every key page ready from portfolio to pricing.",
    "results": [
      "A full-bleed violet hero with an oversized light serif headline gives agencies an instantly memorable first impression.",
      "Portfolio, services, process and pricing sections tell the agency story in a clear order, from proof to offer to contact.",
      "Dark and light sections built from shared components let buyers restyle the whole site from a few colour and type settings."
    ],
    "conclusion": "LumoFlow shows how I balance strong visual identity with a clear structure that guides visitors from first impression to enquiry."
  },
  "voltsflow": {
    "hero": "/img/voltsflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Electrical services"
      },
      {
        "label": "Pages",
        "value": "8 pages + 6 service"
      }
    ],
    "intro": "VoltsFlow is a Webflow ecommerce template I designed for electricians and home-service businesses that take service requests and also sell products online.",
    "challenge": "People looking for an electrician want to know quickly that a company is safe, reliable and affordable, and how to reach it. VoltsFlow needed fast contact paths, clear services and pricing, real project proof and a working shop.",
    "statement": "People looking for an electrician want to know quickly that a company is safe, reliable and affordable, and how to reach it.",
    "stats": [
      {
        "value": "15",
        "label": "Sections on the home page"
      },
      {
        "value": "8",
        "label": "Main pages, incl. shop"
      },
      {
        "value": "6",
        "label": "Service detail pages"
      },
      {
        "value": "3",
        "label": "Pricing plans with toggle"
      }
    ],
    "process": [
      {
        "title": "Research & content planning",
        "text": "Reviewed trade and home-service sites and listed what customers need: services, trust, pricing, projects and fast contact."
      },
      {
        "title": "Information architecture",
        "text": "Planned eight main pages and six service pages, and placed contact and quote options at every key point."
      },
      {
        "title": "Wireframing",
        "text": "Wireframed the hero with its service form, the service cards and the pricing table for quick scanning."
      },
      {
        "title": "Visual design & components",
        "text": "Paired strong job-site photography with bold orange calls to action and blue accents, built as reusable cards and sections."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Checked the forms, pricing toggle, shop and cart on the built site across all screen sizes."
      }
    ],
    "gallery": [
      "/img/voltsflow-thumb.webp",
      "/img/voltsflow-g1.webp",
      "/img/voltsflow-ap1b.webp",
      "/img/voltsflow-ap2b.webp"
    ],
    "approach": "Real job-site photography with a dark overlay makes the hero feel professional and grounded. Bright safety-orange buttons and electric-blue accents point to every action, while white cards, simple line icons and a clean sans keep services and pricing easy to compare. The goal was a site that looks dependable at first glance and gets customers from a problem to a service request in as few steps as possible.",
    "principles": [
      { title: "Colour", text: "Real job-site photography under a dark overlay feels professional and grounded. Bright safety orange marks every call to action, and electric-blue accents highlight key details like icons and labels." },
      { title: "Typography", text: "A clean, sturdy sans keeps service names, prices and steps direct and easy to compare. Headlines stay short so visitors understand each section in seconds." },
      { title: "Layout & rhythm", text: "Contact and quote options appear at every key point, starting with the service form in the hero. Services, the four-step work process, projects and pricing follow in the order customers ask their questions." },
      { title: "Components & responsive", text: "White service cards, simple line icons, the pricing table with its monthly and annual toggle, and shop cards are built as reusable components, checked with the forms and cart on desktop, tablet and mobile." },
    ],
    "statement2": "VoltsFlow gives service businesses a complete website that captures leads, shows their work and sells products, ready to launch.",
    "wide": "/img/voltsflow-ov.webp",
    "impact": "VoltsFlow gives service businesses a complete website that captures leads, shows their work and sells products, ready to launch.",
    "results": [
      "A quick service form in the hero lets visitors request help in seconds.",
      "Services, a four-step work process and recent projects explain the work and build confidence.",
      "Three pricing plans with a monthly and annual toggle, plus a shop and cart, turn interest into bookings and sales."
    ],
    "conclusion": "VoltsFlow shows how I design conversion-focused service sites where the next step is always clear."
  },
  "industryflow": {
    "hero": "/img/industryflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Manufacturing"
      },
      {
        "label": "Pages",
        "value": "9 pages + 5 utility"
      }
    ],
    "intro": "IndustryFlow is a Webflow website template I designed for manufacturing, construction and industrial companies that serve clients across many sectors.",
    "challenge": "Industrial companies need to look established and capable, explain several areas of work, and make it easy to request a quote. IndustryFlow needed a strong, credible look with room for services, projects, locations, team and careers.",
    "statement": "Industrial companies need to look established and capable, explain several areas of work, and make it easy to request a quote.",
    "stats": [
      {
        "value": "11",
        "label": "Sections on the home page"
      },
      {
        "value": "9",
        "label": "Main pages, incl. team and careers"
      },
      {
        "value": "4",
        "label": "Industries in the services grid"
      },
      {
        "value": "3",
        "label": "Hero slides"
      }
    ],
    "process": [
      {
        "title": "Research & content planning",
        "text": "Studied industrial and construction company sites and listed the content they rely on: services, projects, reach, quotes and careers."
      },
      {
        "title": "Information architecture",
        "text": "Planned nine main pages and ordered the home page from capability to services, process, reach, projects and quote."
      },
      {
        "title": "Wireframing",
        "text": "Wireframed the hero slider, services grid and map section to balance large photography with clear facts."
      },
      {
        "title": "Visual design & components",
        "text": "Combined industrial photography, bold orange accents and fine vertical grid lines into a strong, structured system."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Reviewed the slider, forms and responsive layouts on the built site across devices."
      }
    ],
    "gallery": [
      "/img/industryflow-thumb.webp",
      "/img/industryflow-g1.webp",
      "/img/industryflow-ap1b.webp",
      "/img/industryflow-ap2b.webp"
    ],
    "approach": "Dramatic industrial photography sets a powerful tone, and a single bold orange marks every action. Thin vertical grid lines run behind the content to give the page an engineered, structured feel, while a sturdy sans and square cards keep it practical. The goal was to make a company look capable and established at a glance, then back that impression with clear facts about services, reach and projects.",
    "principles": [
      { title: "Colour", text: "Dramatic industrial photography sets a powerful tone, kept mostly dark and neutral. One bold orange is used for every action and highlight, so buttons and key facts are easy to find." },
      { title: "Typography", text: "A sturdy sans with confident headings matches the industrial subject. Facts like services, office details and employee numbers are set clearly so they can be scanned quickly." },
      { title: "Layout & rhythm", text: "Thin vertical grid lines run behind the content and give the pages an engineered, structured feel. The home page moves from capability to services, process, reach, projects and quote." },
      { title: "Components & responsive", text: "The hero slider, square service cards, world map section and quote form are reusable components. Large photos are balanced with short facts so the layout stays strong on tablet and mobile." },
    ],
    "statement2": "IndustryFlow gives industrial businesses a credible, complete website that presents their capabilities and generates quote requests.",
    "wide": "/img/industryflow-ov.webp",
    "impact": "IndustryFlow gives industrial businesses a credible, complete website that presents their capabilities and generates quote requests.",
    "results": [
      "A three-slide hero introduces manufacturing, construction and resources, each with a quote button.",
      "Service cards for solar energy, automotive, construction and aviation show range at a glance.",
      "A world map with office details and employee count makes the company feel established and global."
    ],
    "conclusion": "IndustryFlow shows how I turn a complex, multi-sector business into a clear and confident website."
  },
  "rooflow": {
    "hero": "/img/rooflow-h1.webp",
    "meta": [
      {
        "label": "Type",
        "value": "Webflow template"
      },
      {
        "label": "Industry",
        "value": "Roofing services"
      },
      {
        "label": "Pages",
        "value": "8 pages + 5 utility"
      }
    ],
    "intro": "RooFlow is a Webflow website template I designed for roofing companies and contractors who want to stand out from typical trade websites.",
    "challenge": "Most roofing sites look the same. RooFlow needed a bold, memorable look that still covers what customers need: services, past projects, a simple process, reviews and a fast quote request.",
    "statement": "Most roofing sites look the same.",
    "stats": [
      {
        "value": "11",
        "label": "Sections on the home page"
      },
      {
        "value": "8",
        "label": "Main pages, incl. team and pricing"
      },
      {
        "value": "4",
        "label": "Roofing services featured"
      },
      {
        "value": "5",
        "label": "Utility pages, incl. style guide"
      }
    ],
    "process": [
      {
        "title": "Research & content planning",
        "text": "Looked at roofing and contractor sites and listed the essentials: services, projects, process, reviews and quotes."
      },
      {
        "title": "Information architecture",
        "text": "Planned eight main pages and ordered the home page from bold promise to services, projects, process and quote."
      },
      {
        "title": "Wireframing",
        "text": "Wireframed the hero, services row and project cards to keep big visuals with short, clear text."
      },
      {
        "title": "Visual design & components",
        "text": "Designed the black and safety-orange system with 3D lettering, line icons and large project photo cards."
      },
      {
        "title": "Webflow build & design QA",
        "text": "Checked the built site, quote form and project pages on desktop, tablet and mobile."
      }
    ],
    "gallery": [
      "/img/rooflow-thumb.webp",
      "/img/rooflow-g1.webp",
      "/img/rooflow-ap1b.webp",
      "/img/rooflow-ap2b.webp"
    ],
    "approach": "A dark, black base with bright roof-tile orange gives RooFlow a bold, modern edge. A 3D orange ROOF wordmark anchors the hero, a technical grotesk with double-slash labels adds character, and large project photos with thin outlines keep the work in focus. The goal was to break away from the look of typical trade websites while keeping the essentials, services, projects and a free quote, simple to find.",
    "principles": [
      { title: "Colour", text: "A black base with bright roof-tile orange gives RooFlow a bold, modern edge. Orange is used for the wordmark, buttons and labels, so the brand and every action stand out on the dark background." },
      { title: "Typography", text: "A technical grotesk with double-slash labels adds character and a precise, builder-like voice, while short headlines and plain body text keep the information easy to follow." },
      { title: "Layout & rhythm", text: "The home page runs from bold promise to services, projects, process and quote. Big visuals are paired with short text, giving each section one clear message." },
      { title: "Components & responsive", text: "The 3D ROOF wordmark, line icons, project photo cards with thin outlines and the quote form are reusable components, checked on desktop, tablet and mobile." },
    ],
    "statement2": "RooFlow gives roofing businesses a distinctive, ready-to-launch website that looks premium and makes requesting a quote easy.",
    "wide": "/img/rooflow-ov.webp",
    "impact": "RooFlow gives roofing businesses a distinctive, ready-to-launch website that looks premium and makes requesting a quote easy.",
    "results": [
      "A 3D orange ROOF headline on black gives the brand an unforgettable first screen.",
      "Services, selected projects and a clear step-by-step process explain the work in plain language.",
      "A free-quote form with a rating and reviews turns visitors into enquiries."
    ],
    "conclusion": "RooFlow shows how a strong visual idea can make a trade business stand out while staying clear and useful."
  }
};
