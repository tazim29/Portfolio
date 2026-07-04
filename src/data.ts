import { Project, Service, SkillCategory, TimelineEvent } from "./types";

export const PERSONAL_INFO = {
  name: "MD Arbit Islam Tazim",
  fullName: "Mohammad Arbit Islam Tazim",
  greeting: "Hi there! 👋",
  titles: [
    "Digital Creative",
    "Social Media Manager",
    "Graphic Designer",
    "Web Developer"
  ],
  titleBadges: [
    "Digital Solutions Architect",
    "Creative Technologist",
    "Growth Partner"
  ],
  description: "I help businesses build a robust digital presence through creative branding, professional social media management, modern web development, and high-converting marketing strategies. With 4 years of expertise in Graphic Design (since 2022) and 1 year of Web Development experience, I create cohesive visual assets and responsive digital solutions designed to drive real growth.",
  aboutText: "I'm a passionate Digital Creative from Bangladesh with 4 years of professional experience in Graphic Design (Logo, Brand Identity, and Social Media Graphics) and 1 year of hands-on experience in Web Development (building fully-responsive SaaS applications, portfolio portals, and e-commerce websites). I combine aesthetics with functionality, making sure every logo, social post, ad banner, or codebase I deliver is of premium professional quality to help your business stand out globally.",
  journeyText: "My creative freelance journey began in 2022, focusing initially on brand design, vector graphics, and visual storytelling. Over the years, I expanded into strategic Meta Ads and comprehensive Social Media Management. Now, in 2026, with an added year of modern web development (React, TypeScript, Tailwind CSS), I offer complete 360-degree digital solutions to local and global businesses alike, continuously learning and upgrading my skillset to stay at the cutting edge.",
  quote: "Design with Purpose. Develop with Passion. Grow with Strategy.",
  contactCTA: "Ready to Unlock Your Brand's Full Potential?",
  contactDescription: "If you're looking for someone who can help your business stand out online through creative design, modern websites, and strategic digital marketing, I'd love to work with you.",
};

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/qr/RTMOCVYVJNK6L1",
  linkedin: "https://www.linkedin.com/in/md-arbit-islam-tazim-202b5b390",
  facebook: "https://www.facebook.com/share/1A558ssL4w/",
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2022",
    title: "Graphic Design Launch",
    description: "Launched freelance creative journey centering on vector graphics, elegant logos, custom brand identities, and high-impact social media banners. (Beginning of 4 years of professional design experience).",
    color: "bg-yellow-200",
    countries: ["Bangladesh"]
  },
  {
    year: "2023",
    title: "Global Brand Collaboration",
    description: "Expanded visual operations to service international businesses across the USA, UK, and Canada, delivering corporate brochures, premium logo suites, and comprehensive brand style guidelines.",
    color: "bg-purple-200",
    countries: ["USA", "Canada"]
  },
  {
    year: "2024",
    title: "Meta Ads & Social Growth Campaigns",
    description: "Mastered high-budget Facebook and Instagram marketing, executing targeted lead-generation funnels and organic social media content plans that significantly scaled business revenue.",
    color: "bg-pink-200",
    countries: ["Bangladesh", "USA", "UK"]
  },
  {
    year: "2025",
    title: "Entering Web Development",
    description: "Began specializing in custom front-end development, learning HTML, CSS, JavaScript, and React to bridge the gap between premium visual design and high-performance, responsive code.",
    color: "bg-emerald-200",
    countries: ["Bangladesh", "USA", "Canada"]
  },
  {
    year: "2026 - Present",
    title: "Full-Stack Creative Developer",
    description: "Consolidating 1 year of professional Web Development and 4 years of Graphic Design expertise. Focusing on building high-performance responsive web interfaces, designing aesthetic client dashboards, and integrating comprehensive visual brand guidelines to deliver complete, premium-quality digital solutions.",
    color: "bg-cyan-200",
    countries: ["Bangladesh", "USA", "Canada", "UK"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Digital Marketing",
    color: "bg-orange-200",
    skills: ["Facebook Ads", "Lead Generation", "Audience Research", "Campaign Optimization"]
  },
  {
    title: "Social Media",
    color: "bg-sky-200",
    skills: ["Facebook Page Management", "Content Planning", "Community Management", "Brand Strategy"]
  },
  {
    title: "Graphic Design",
    color: "bg-pink-200",
    skills: ["Brand Identity", "Logo Design", "Social Media Design", "Banner Design", "Product Promotion Design"]
  },
  {
    title: "Website Development",
    color: "bg-emerald-200",
    skills: ["Business Websites", "Portfolio Websites", "Landing Pages", "E-commerce Websites", "Responsive Design", "UI/UX Improvement"]
  },
  {
    title: "Video Editing",
    color: "bg-violet-200",
    skills: ["Promotional Videos", "Social Media Reels", "Motion Graphics", "Product Videos"]
  }
];

export const TECH_STACK = [
  { name: "HTML5", category: "tech" },
  { name: "CSS3", category: "tech" },
  { name: "JavaScript", category: "tech" },
  { name: "React", category: "tech" },
  { name: "TypeScript", category: "tech" },
  { name: "Tailwind CSS", category: "tech" },
  { name: "Vite", category: "tech" },
  { name: "Git", category: "tech" },
  { name: "GitHub", category: "tech" },
  { name: "Firebase", category: "tech" },
  { name: "Supabase", category: "tech" },
  { name: "Adobe Photoshop", category: "tool" },
  { name: "Adobe Illustrator", category: "tool" },
  { name: "Adobe After Effects", category: "tool" },
  { name: "DaVinci Resolve", category: "tool" },
  { name: "Figma", category: "tool" },
  { name: "Canva", category: "tool" }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Ultimate Rack Solutions",
    tagline: "E-Commerce Web Platform & Complete Brand Identity",
    description: "Designed and developed a robust, high-performance E-Commerce website for a leading industrial rack manufacturer. Alongside the development, redesigned their corporate logo, crafted professional Facebook cover layouts, created multiple promotional social media posts, and executed advanced product manipulation graphics to elevate their digital aesthetic.",
    tags: ["E-Commerce", "Web Dev", "Logo Redesign", "Brand Identity", "Product Manipulation", "Social Media Graphics", "Bangladesh"],
    category: "web",
    color: "bg-emerald-200"
  },
  {
    id: "proj-2",
    title: "Architect Furniture And Interior",
    tagline: "Comprehensive Brand Identity & High-Converting Facebook Ads",
    description: "Established a premium brand identity for a modern furniture company, designing a cohesive corporate logo, high-impact Facebook cover photos, and highly aesthetic social media content posts. Concurrently managed high-ROI Facebook & Instagram ad campaigns to showcase their products, driving high customer engagement and showroom inquiries.",
    tags: ["Brand Identity", "Logo Design", "Cover Photo", "Social Post Design", "Facebook Ads", "Bangladesh"],
    category: "graphics",
    color: "bg-amber-200"
  },
  {
    id: "proj-3",
    title: "Barberivo",
    tagline: "Fully Responsive Functional SaaS Web Platform",
    description: "Built a sleek, high-performance Software-as-a-Service (SaaS) platform for barbers and salons. Focused on delivering a pixel-perfect responsive user interface, intuitive booking layouts, and modern dashboards that look amazing on both desktop and mobile.",
    tags: ["SaaS Platform", "Web Development", "React", "Tailwind CSS", "UI/UX"],
    category: "web",
    color: "bg-indigo-200"
  },
  {
    id: "proj-4",
    title: "Apex Legal Partners",
    tagline: "Modern Law Firm Web Platform",
    description: "Built a fully-responsive, high-performance web presence with interactive appointment booking, SEO, and elegant layouts for a Chicago-based legal services agency.",
    tags: ["Web Development", "React", "Tailwind CSS", "UI/UX", "USA"],
    category: "web",
    color: "bg-sky-200"
  },
  {
    id: "proj-5",
    title: "Maplewood Consulting",
    tagline: "High-Converting Agency Portal",
    description: "Developed a fast, modern corporate web hub with dynamic service listings and direct client contact workflows to elevate their professional digital footprint in Toronto.",
    tags: ["Web Dev", "Responsive Design", "UI/UX Design", "Canada"],
    category: "web",
    color: "bg-rose-200"
  },
  {
    id: "proj-6",
    title: "London Coffee Collective",
    tagline: "Minimalist Brand Logo & Identity Pack",
    description: "Designed a sophisticated visual logo, vector iconography, and complete brand identity guidelines for a series of premium independent coffee shops.",
    tags: ["Logo Design", "Brand Identity", "Vector Graphics", "UK"],
    category: "graphics",
    color: "bg-violet-200"
  },
  {
    id: "proj-7",
    title: "Vortex Esports League",
    tagline: "Dynamic Tournament Branding & Custom Vectors",
    description: "Designed custom vector logos, high-contrast match schedules, player announcement banner templates, and live-stream overlay layouts for an international esports tournament.",
    tags: ["Tournament Branding", "Custom Vector Design", "Overlay Layouts", "UK"],
    category: "graphics",
    color: "bg-indigo-100"
  },
  {
    id: "proj-8",
    title: "Nourish Organic Foods",
    tagline: "Premium Organic Packaging & Brand Mascot",
    description: "Crafted minimal, eco-friendly food packaging label files, clean brand vector assets, and bespoke illustrations to present an organic health-conscious identity for a premium global exporter.",
    tags: ["Package Design", "Label Illustration", "Brand Guidelines", "Canada"],
    category: "graphics",
    color: "bg-green-100"
  },
  {
    id: "proj-9",
    title: "Nova Esthetics",
    tagline: "Aesthetic Content & Page Management",
    description: "Curated a visually gorgeous Instagram and Facebook content calendar, designed luxury-themed post templates, and handled full-service community management to cultivate a premium online client base for an elite skincare studio.",
    tags: ["Social Media Management", "Content Planning", "Community Growth", "UK"],
    category: "social",
    color: "bg-cyan-200"
  },
  {
    id: "proj-10",
    title: "Elite Dental Care",
    tagline: "Aesthetic Patient Engagement & Custom Grid Curation",
    description: "Curated and scheduled highly informative, visually aesthetic social media layouts and health awareness graphics for a leading private clinic. Significantly enhanced patient engagement and built local authority.",
    tags: ["Social Media Management", "Content Scheduling", "Health Branding", "USA"],
    category: "social",
    color: "bg-sky-100"
  },
  {
    id: "proj-11",
    title: "Apex Real Estate BD",
    tagline: "Real Estate Social Media Brand Strategy",
    description: "Created engaging property walkthrough graphics, premium interactive story templates, and handled active daily audience engagement to nurture potential high-value property buyers in Dhaka.",
    tags: ["Social Media Management", "Lead Engagement", "Content Curation", "Bangladesh"],
    category: "social",
    color: "bg-amber-100"
  },
  {
    id: "proj-12",
    title: "Veloce Activewear",
    tagline: "Advanced Meta Ads Campaign Strategy",
    description: "Engineered highly-profitable Facebook and Instagram ad funnels with custom demographic targeting, yielding a significant increase in online store checkout events and conversion rate.",
    tags: ["Facebook Ads", "Sales Funnel", "Audience Research", "USA"],
    category: "marketing",
    color: "bg-pink-200"
  },
  {
    id: "proj-13",
    title: "Zenith Wellness Center",
    tagline: "High-ROI Facebook Lead Generation",
    description: "Set up and scaled highly targeted local Facebook advertising campaigns with lead-capture workflows, successfully lowering lead acquisition costs while driving consultation bookings.",
    tags: ["Facebook Ads", "Lead Generation", "Campaign Optimization", "Canada"],
    category: "marketing",
    color: "bg-emerald-300"
  }
];

export const SERVICES: Service[] = [
  {
    id: "srv-1",
    title: "Social Media Management",
    description: "Take back your time while your brand grows. I handle everything from aesthetic content grids to active audience engagement.",
    iconName: "Share2",
    color: "bg-pink-200",
    bullets: ["Facebook Page Management", "Strategic Content Planning", "Interactive Community Management", "Actionable Brand Growth Strategy"]
  },
  {
    id: "srv-2",
    title: "Facebook Ads Management",
    description: "Stop wasting budget. Get high-converting laser-targeted campaigns that feed your sales funnel and drive real business revenue.",
    iconName: "TrendingUp",
    color: "bg-orange-200",
    bullets: ["B2B & B2C Lead Generation", "Deep Audience & Competitor Research", "Advanced Facebook Pixels & Event Setup", "Continuous Campaign Performance Optimization"]
  },
  {
    id: "srv-3",
    title: "Graphic & Brand Identity Design",
    description: "Stand out in a crowded market. I design professional visual assets that make your brand look premium, trustworthy, and memorable.",
    iconName: "Palette",
    color: "bg-purple-200",
    bullets: ["Custom Logo Design", "Aesthetic Social Media Graphics", "High-Impact Banner & Brochure Layouts", "Product Promotion & Packaging Visuals"]
  },
  {
    id: "srv-4",
    title: "Website & Landing Page Development",
    description: "Turn clicks into clients. I build ultra-fast, modern, mobile-first websites with clean UX that load instantly and convert visitors.",
    iconName: "Code",
    color: "bg-emerald-200",
    bullets: ["Custom Business & Landing Pages", "Modern Portfolio & CV Sites", "Conversion-Optimized E-commerce Sites", "100% Mobile Responsive Layouts & Core UI/UX"]
  },
  {
    id: "srv-5",
    title: "Video Editing & Motion Graphics",
    description: "Capture attention within the first 3 seconds. High-retention promotional videos and vertical reels optimized for organic reach.",
    iconName: "Film",
    color: "bg-cyan-200",
    bullets: ["Engaging Promotional Videos", "High-Retention Instagram/Facebook Reels", "Smooth Motion Graphics & Intros", "Sales-Focused Product Video Ads"]
  }
];
