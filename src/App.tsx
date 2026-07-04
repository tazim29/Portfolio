import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Share2,
  TrendingUp,
  Palette,
  Code,
  Film,
  ArrowUpRight,
  MessageSquare,
  Calendar,
  Check,
  Globe,
  User,
  MapPin,
  ExternalLink,
  Layers,
  Menu,
  X,
  Sparkles,
  Award,
  ChevronDown,
  Skull,
  Anchor,
  Compass,
  Briefcase,
  Layers2,
  Linkedin,
  Facebook
} from "lucide-react";
import {
  PERSONAL_INFO,
  SOCIAL_LINKS,
  TIMELINE_EVENTS,
  SKILL_CATEGORIES,
  TECH_STACK,
  PROJECTS,
  SERVICES
} from "./data";

// ESM imports for images to let Vite resolve, hash, and serve them correctly in both dev and production
import CREATIVE_AVATAR from "./assets/images/tazim_avatar_1783156856936.jpg";
import PIRATE_AVATAR from "./assets/images/tazim_pirate_1783156874929.jpg";

export default function App() {
  const [isPirateMode, setIsPirateMode] = useState(false);
  const [activeProjectFilter, setActiveProjectFilter] = useState<string>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // Contact form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formInquiryType, setFormInquiryType] = useState("SMM");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;
    
    // Simulate API call success
    setFormSubmitted(true);
    setTimeout(() => {
      // Open WhatsApp as an option after submit to make it super interactive
      const waText = `Hi Arbit, I filled out your portfolio contact form! \nName: ${formName}\nEmail: ${formEmail}\nService: ${formInquiryType}\nMessage: ${formMessage}`;
      const waUrl = `https://wa.me/8801700000000?text=${encodeURIComponent(waText)}`; // Placeholder wa link using details
      console.log("Form data logged", waText);
    }, 1500);
  };

  const filteredProjects = activeProjectFilter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeProjectFilter);

  // Helper for rendering icons dynamically
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Share2": return <Share2 className="w-6 h-6 stroke-[2.5]" />;
      case "TrendingUp": return <TrendingUp className="w-6 h-6 stroke-[2.5]" />;
      case "Palette": return <Palette className="w-6 h-6 stroke-[2.5]" />;
      case "Code": return <Code className="w-6 h-6 stroke-[2.5]" />;
      case "Film": return <Film className="w-6 h-6 stroke-[2.5]" />;
      default: return <Briefcase className="w-6 h-6 stroke-[2.5]" />;
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "marketing": return "Digital Marketing";
      case "social": return "Social Media";
      case "graphics": return "Graphic Design";
      case "web": return "Website Development";
      default: return cat;
    }
  };

  const handleInquireService = (serviceTitle: string) => {
    setFormInquiryType(serviceTitle);
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`min-h-screen bg-line-grid font-sans text-black transition-colors duration-500 overflow-x-hidden ${isPirateMode ? "dark bg-neutral-900 text-white" : ""}`}>
      
      {/* HEADER / NAVBAR */}
      <nav className={`sticky top-0 z-50 px-4 py-3 md:py-4 transition-all duration-300 ${isPirateMode ? "bg-neutral-950/95 border-b-3 border-black" : "bg-[#fcfbf7]/90 border-b-3 border-black"} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className={`px-3 py-1 text-xl md:text-2xl font-display font-black border-3 border-black neo-shadow-black transition-all ${isPirateMode ? "bg-red-600 text-black shadow-red-800" : "bg-cyan-300 text-black"}`}>
              MD
            </div>
            <span className="hidden sm:inline font-display font-bold text-lg md:text-xl tracking-tight">
              Arbit <span className={`text-xs px-2 py-0.5 border-2 border-black ml-1 rounded font-mono ${isPirateMode ? "bg-red-500 text-black" : "bg-yellow-300 text-black"}`}>CREATIVE</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="#home" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">Home</a>
            <a href="#about" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">About</a>
            <a href="#journey" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">Journey</a>
            <a href="#skills" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">Skills</a>
            <a href="#projects" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">Projects</a>
            <a href="#services" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">Services</a>
            <a href="#contact" className="font-display font-bold text-sm tracking-wide hover:underline hover:underline-offset-4 transition-all">Contact</a>
          </div>

          {/* Nav Right CTA & Burger */}
          <div className="flex items-center gap-3">
            {/* Pirate Toggle */}
            <button
              onClick={() => setIsPirateMode(!isPirateMode)}
              id="mode-toggle-btn"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-black text-xs font-mono font-bold transition-all duration-300 neo-shadow-black-sm active:translate-y-0.5 ${
                isPirateMode 
                  ? "bg-red-500 hover:bg-red-600 text-black" 
                  : "bg-yellow-300 hover:bg-yellow-400 text-black"
              }`}
              title="Toggle website concept mode!"
            >
              {isPirateMode ? "🏴‍☠️ Pirate Mode ON" : "💡 Creative Mode"}
            </button>

            {/* Main Contact CTA Button */}
            <a
              href="#contact"
              className={`hidden md:inline-flex items-center gap-1 px-4 py-2 font-display font-extrabold border-2 border-black rounded-lg text-sm neo-shadow-black-sm hover:translate-y-[-2px] transition-all text-black active:translate-y-0.5 ${
                isPirateMode ? "bg-red-500 hover:bg-red-400" : "bg-cyan-300 hover:bg-cyan-200"
              }`}
            >
              Get in Touch!
            </a>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 border-2 border-black bg-white text-black neo-shadow-black-sm rounded-lg"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className={`lg:hidden mt-3 border-t-2 border-black pt-3 flex flex-col gap-3 font-display font-bold ${isPirateMode ? "text-white" : "text-black"}`}
            >
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">Home</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">About</a>
              <a href="#journey" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">Journey</a>
              <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">Skills</a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">Projects</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">Services</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 px-2 hover:bg-black/5 rounded">Contact</a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-center py-2 border-2 border-black rounded-lg neo-shadow-black-sm active:translate-y-0.5 ${isPirateMode ? "bg-red-500 text-black" : "bg-cyan-300 text-black"}`}
              >
                Get in Touch!
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative pt-8 pb-16 md:pt-16 md:pb-24 px-4 overflow-hidden">
        {/* Floating Decorative Elements (Only in Creative Mode) */}
        {!isPirateMode && (
          <>
            <div className="absolute top-10 left-[5%] animate-bounce hidden md:block">
              <div className="bg-cyan-300 px-3 py-1.5 border-2 border-black font-mono text-xs font-bold neo-shadow-black rotate-[-6deg]">
                &lt;/&gt; Web Dev
              </div>
            </div>
            <div className="absolute bottom-20 left-[8%] hidden lg:block">
              <div className="bg-yellow-300 p-2.5 border-2 border-black rounded-xl neo-shadow-black rotate-[12deg]">
                <Palette className="w-6 h-6" />
              </div>
            </div>
            <div className="absolute top-24 right-[10%] hidden md:block">
              <div className="bg-pink-300 px-3 py-1.5 border-2 border-black font-mono text-xs font-bold neo-shadow-black rotate-[8deg]">
                ✨ Brand Strategist
              </div>
            </div>
          </>
        )}

        {/* Pirate Mode Floating Badges */}
        {isPirateMode && (
          <>
            <div className="absolute top-12 left-[4%] animate-pulse hidden md:block">
              <div className="bg-red-600 text-white px-3 py-1.5 border-2 border-black font-mono text-xs font-bold neo-shadow-black rotate-[-8deg] flex items-center gap-1.5">
                <Skull className="w-3.5 h-3.5" /> Direct Conversion
              </div>
            </div>
            <div className="absolute bottom-24 right-[8%] hidden lg:block">
              <div className="bg-amber-600 text-white p-2.5 border-2 border-black rounded-xl neo-shadow-black rotate-[15deg]">
                <Anchor className="w-6 h-6" />
              </div>
            </div>
          </>
        )}

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Hero Text Left */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Banner Greeting */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={`inline-flex items-center gap-2 px-3 py-1 border-2 border-black rounded-md font-mono text-xs md:text-sm font-black mb-4 neo-shadow-black-sm ${
                isPirateMode ? "bg-red-600 text-black" : "bg-cyan-300 text-black"
              }`}
            >
              <span>{PERSONAL_INFO.greeting}</span>
            </motion.div>

            {/* Giant Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight leading-[1.1] mb-5">
              I'm{" "}
              <span className="relative inline-block">
                <span className={`relative z-10 px-2 mr-1 ${isPirateMode ? "text-red-500" : "text-black"}`}>
                  {PERSONAL_INFO.name}
                </span>
                <span className={`absolute bottom-1 left-0 w-full h-[30%] -z-0 opacity-80 ${isPirateMode ? "bg-red-800" : "bg-cyan-300"}`}></span>
              </span>
            </h1>

            {/* Title Badges / Pill Layout */}
            <div className="flex flex-wrap gap-2 mb-6">
              {PERSONAL_INFO.titleBadges.map((badge, idx) => (
                <span 
                  key={idx} 
                  className={`px-3 py-1 border-2 border-black text-xs md:text-sm font-mono font-bold rounded-full ${
                    idx === 0 ? "bg-yellow-200 text-black" : 
                    idx === 1 ? "bg-pink-200 text-black" : 
                    "bg-emerald-200 text-black"
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Creative Tagline & Subtext */}
            <p className={`text-base md:text-lg mb-8 leading-relaxed max-w-xl ${isPirateMode ? "text-neutral-300" : "text-neutral-700"}`}>
              {isPirateMode ? (
                <span className="font-mono text-sm block border-l-4 border-red-500 pl-3 italic text-neutral-400">
                  "Ahoy, traveler! Since 2022, I've been commanding campaigns across the digital ocean, deploying high-converting sales-funnels and beautiful websites for clients from USA to Bangladesh. Let's conquer the high seas together!"
                </span>
              ) : (
                PERSONAL_INFO.description
              )}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className={`w-full sm:w-auto text-center px-6 py-3.5 text-base md:text-lg font-display font-black border-3 border-black neo-shadow-black neo-shadow-hover rounded-lg hover:translate-y-[-2px] transition-all text-black ${
                  isPirateMode ? "bg-red-500 hover:bg-red-400" : "bg-cyan-300 hover:bg-cyan-200"
                }`}
              >
                Let's Talk
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto text-center px-6 py-3.5 text-base md:text-lg font-display font-black bg-yellow-300 hover:bg-yellow-200 border-3 border-black neo-shadow-black neo-shadow-hover rounded-lg text-black hover:translate-y-[-2px] transition-all"
              >
                Explore Services
              </a>
            </div>

            {/* Social Links Panel (Strictly WhatsApp, LinkedIn, Facebook) */}
            <div className="mt-8 flex items-center gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-60">Connect With Me:</span>
              <div className="flex items-center gap-2.5">
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="p-2 border-2 border-black bg-emerald-400 hover:bg-emerald-300 text-black rounded-lg neo-shadow-black-sm transition-all hover:translate-y-[-1px]"
                  title="WhatsApp Profile"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="p-2 border-2 border-black bg-blue-500 hover:bg-blue-400 text-white rounded-lg neo-shadow-black-sm transition-all hover:translate-y-[-1px]"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="p-2 border-2 border-black bg-[#1877F2] hover:bg-[#1877F2]/90 text-white rounded-lg neo-shadow-black-sm transition-all hover:translate-y-[-1px]"
                  title="Facebook Profile"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Hero Portrait Right Block */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] aspect-[4/5] p-2 bg-neutral-100 dark:bg-neutral-800 border-3 border-black neo-shadow-black-lg rounded-2xl">
              
              {/* Paper yellow tape on top right */}
              <div className="absolute top-[-15px] right-[10%] w-24 h-8 bg-yellow-200/90 hover:bg-yellow-300 border-2 border-black border-dashed flex items-center justify-center -rotate-6 z-20 shadow-sm">
                <span className="font-mono text-[10px] font-black text-black">CRAFTED 2026</span>
              </div>

              {/* FLOATING RETRO DECORATIVE STICKERS */}
              {/* Sticker Bottom Right */}
              <div className="absolute bottom-[-10px] right-[-15px] z-20 rotate-3 animate-bounce">
                <div className={`p-2.5 border-2 border-black rounded-lg text-xs font-display font-black text-black neo-shadow-black-sm ${
                  isPirateMode ? "bg-red-500" : "bg-emerald-300"
                }`}>
                  Building Brands. <br/>Creating Impact.
                </div>
              </div>

              {/* Image Frame Container */}
              <div className="w-full h-full relative overflow-hidden rounded-xl border-2 border-black bg-sky-200">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={isPirateMode ? "pirate" : "creative"}
                    initial={{ opacity: 0, x: isPirateMode ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isPirateMode ? -20 : 20 }}
                    transition={{ duration: 0.3 }}
                    src={isPirateMode ? PIRATE_AVATAR : CREATIVE_AVATAR}
                    alt={isPirateMode ? "Captain Arbit Tazim Avatar" : "Arbit Tazim Avatar"}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Grid Overlay inside the photo frame to matches comic book vibe */}
                <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>

                {/* Frame Mode Label Overlay */}
                <div className="absolute top-3 left-3 bg-black/75 px-2.5 py-1 rounded border border-white/20 backdrop-blur-sm pointer-events-none">
                  <span className="text-[10px] font-mono text-white tracking-widest uppercase font-bold">
                    {isPirateMode ? "⚓ CAPTAIN MODE" : "💼 CREATIVE MODE"}
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* LOGO STRIP / TOOL MARQUEE (WordPress, Figma, Photoshop, Meta etc) */}
        <div className="max-w-7xl mx-auto mt-20">
          <div className="border-t-3 border-b-3 border-black py-4 bg-yellow-300/10 backdrop-blur-sm overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 px-4">
            <span className="font-display font-extrabold text-sm tracking-wider uppercase whitespace-nowrap text-yellow-600 dark:text-yellow-400">
              🛠️ Core Stack & Platforms:
            </span>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {["WordPress", "Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects", "Meta Ads"].map((tool) => (
                <span
                  key={tool}
                  className={`px-3 py-1.5 border-2 border-black rounded-md text-xs font-mono font-bold text-black neo-shadow-black-sm ${
                    tool === "Figma" ? "bg-orange-200" :
                    tool === "Meta Ads" ? "bg-sky-200" :
                    tool === "WordPress" ? "bg-emerald-200" :
                    "bg-white"
                  }`}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className={`py-16 px-4 border-t-3 border-black ${isPirateMode ? "bg-neutral-900" : "bg-neutral-50"}`}>
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* About Card Left */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 bg-yellow-100 dark:bg-amber-950/30 border-3 border-black neo-shadow-black rounded-2xl relative overflow-hidden">
              <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-yellow-200/50 rounded-full blur-2xl pointer-events-none"></div>
              
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-red-500 animate-pulse" />
                  <span className="font-mono text-sm font-black tracking-widest uppercase text-neutral-600 dark:text-neutral-400">
                    Natore, Bangladesh 🇧🇩
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-display font-black text-black dark:text-white mb-6">
                  About Me
                </h2>

                <p className="text-base leading-relaxed text-neutral-800 dark:text-neutral-200 mb-6">
                  {PERSONAL_INFO.aboutText}
                </p>
              </div>

              {/* Simple Stats Drawer */}
              <div className="grid grid-cols-3 gap-3 mt-6 border-t-2 border-black/10 pt-6">
                <div className="p-2.5 bg-white dark:bg-neutral-800 border-2 border-black neo-shadow-black-sm rounded-lg text-black dark:text-white flex flex-col justify-center">
                  <span className="font-mono text-[10px] md:text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase">Graphic Design</span>
                  <p className="text-lg md:text-xl font-display font-black text-pink-500">4 Years</p>
                </div>
                <div className="p-2.5 bg-white dark:bg-neutral-800 border-2 border-black neo-shadow-black-sm rounded-lg text-black dark:text-white flex flex-col justify-center">
                  <span className="font-mono text-[10px] md:text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase">Web Dev</span>
                  <p className="text-lg md:text-xl font-display font-black text-emerald-500">1 Year</p>
                </div>
                <div className="p-2.5 bg-white dark:bg-neutral-800 border-2 border-black neo-shadow-black-sm rounded-lg text-black dark:text-white flex flex-col justify-center">
                  <span className="font-mono text-[10px] md:text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase">Reach</span>
                  <p className="text-lg md:text-xl font-display font-black text-cyan-500">4+ Lands</p>
                </div>
              </div>

            </div>

            {/* Focus Card Right (Bangladesh to the World) */}
            <div className="lg:col-span-7 flex flex-col justify-center p-6 md:p-8 bg-white dark:bg-neutral-950 border-3 border-black neo-shadow-black rounded-2xl">
              <h3 className="text-xl md:text-2xl font-display font-black text-black dark:text-white mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-500" />
                The Digital Creative Core
              </h3>
              
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 text-sm md:text-base">
                As a versatile Creative from Bangladesh, my core philosophy is to design things with a true purpose, develop web solutions with unwavering passion, and expand businesses through calculated strategies. Let's look at the pillars of my operations:
              </p>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="p-4 bg-pink-100 dark:bg-pink-950/20 border-2 border-black rounded-xl">
                  <h4 className="font-display font-bold text-black dark:text-white mb-2 flex items-center gap-1.5 text-base">
                    🎨 Visual Creator
                  </h4>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Crafting premium vector graphics, corporate identities, social materials, and high-retention video reels using professional tools like Photoshop, Illustrator, and After Effects.
                  </p>
                </div>

                <div className="p-4 bg-emerald-100 dark:bg-emerald-950/20 border-2 border-black rounded-xl">
                  <h4 className="font-display font-bold text-black dark:text-white mb-2 flex items-center gap-1.5 text-base">
                    💻 Modern Developer
                  </h4>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Coding fully-responsive web portals, e-commerce storefronts, and conversion-optimized landing pages using HTML, CSS, React, TypeScript, and modern styling libraries.
                  </p>
                </div>

                <div className="p-4 bg-sky-100 dark:bg-sky-950/20 border-2 border-black rounded-xl">
                  <h4 className="font-display font-bold text-black dark:text-white mb-2 flex items-center gap-1.5 text-base">
                    📈 Growth Engine
                  </h4>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Designing and executing highly profitable Meta Ads campaigns with robust lead-generation funnels, audience profiling, and rigorous budget optimizations.
                  </p>
                </div>

                <div className="p-4 bg-yellow-100 dark:bg-yellow-950/20 border-2 border-black rounded-xl">
                  <h4 className="font-display font-bold text-black dark:text-white mb-2 flex items-center gap-1.5 text-base">
                    🌍 Global Collaborations
                  </h4>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Collaborated with multiple businesses from Bangladesh, USA, Canada, and UK to help transform their core digital identities and customer operations.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* TIMELINE / JOURNEY SECTION */}
      <section id="journey" className="py-16 px-4 border-t-3 border-black">
        <div className="max-w-4xl mx-auto text-center">
          
          <h2 className="text-3xl md:text-4xl font-display font-black text-black dark:text-white mb-4">
            My Journey
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto mb-12 text-sm md:text-base">
            How I started, scaled, and consolidated my digital services over the past few years.
          </p>

          {/* Timeline Stack */}
          <div className="relative border-l-3 border-black dark:border-white/50 pl-6 md:pl-10 text-left space-y-12 max-w-2xl mx-auto py-4">
            
            {TIMELINE_EVENTS.map((event, idx) => (
              <div key={idx} className="relative">
                
                {/* Year Badge as absolute left bullet */}
                <div className="absolute left-[-32px] md:left-[-48px] top-1.5 flex items-center justify-center">
                  <div className={`px-2.5 py-1 text-xs md:text-sm font-mono font-black border-2 border-black rounded-md neo-shadow-black-sm text-black ${event.color}`}>
                    {event.year}
                  </div>
                </div>

                {/* Event Card */}
                <div className="bg-white dark:bg-neutral-900 border-3 border-black neo-shadow-black p-5 rounded-xl">
                  <h3 className="font-display font-black text-lg md:text-xl text-black dark:text-white mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Connected Countries Flags */}
                  {event.countries && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold uppercase opacity-60 text-black dark:text-white mr-1">Global Delivery:</span>
                      {event.countries.map((c, i) => (
                        <span key={i} className="px-2 py-0.5 border border-black bg-neutral-100 dark:bg-neutral-800 rounded font-mono text-[10px] font-bold text-black dark:text-white">
                          {c === "Bangladesh" ? "Bangladesh 🇧🇩" :
                           c === "USA" ? "United States 🇺🇸" :
                           c === "Canada" ? "Canada 🇨🇦" : "United Kingdom 🇬🇧"}
                        </span>
                      ))}
                    </div>
                  )}

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className={`py-16 px-4 border-t-3 border-black ${isPirateMode ? "bg-neutral-950" : "bg-neutral-50"}`}>
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-black dark:text-white mb-4">
              My Core Skills
            </h2>
            <p className="text-neutral-600 dark:text-neutral-300 text-sm md:text-base">
              A comprehensive breakdown of my digital specialities, tools, and technical competencies.
            </p>
          </div>

          {/* Grid of Skill Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="bg-white dark:bg-neutral-900 border-3 border-black neo-shadow-black p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  
                  {/* Category Title Header */}
                  <div className="flex items-center justify-between mb-5">
                    <span className={`px-3 py-1 border-2 border-black rounded-md text-xs font-mono font-black text-black ${cat.color}`}>
                      CATEGORY 0{idx+1}
                    </span>
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                  </div>

                  <h3 className="text-xl font-display font-black text-black dark:text-white mb-4">
                    {cat.title}
                  </h3>

                  {/* List of Skills */}
                  <ul className="space-y-2.5">
                    {cat.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-black rounded bg-emerald-300 dark:bg-emerald-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                        </div>
                        <span className="text-sm font-mono font-bold text-neutral-800 dark:text-neutral-200">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>

                </div>

                <div className="mt-6 pt-4 border-t border-black/10">
                  <a href="#contact" className="font-mono text-xs font-bold text-yellow-600 dark:text-yellow-400 flex items-center gap-1 hover:underline">
                    Inquire for this module →
                  </a>
                </div>
              </div>
            ))}

            {/* Design Tools & Full Tech Stack Panel */}
            <div className="bg-yellow-100 dark:bg-yellow-950/20 border-3 border-black neo-shadow-black p-6 rounded-2xl md:col-span-2 lg:col-span-3">
              <h3 className="text-xl font-display font-black text-black dark:text-white mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-yellow-600" />
                Detailed Technologies & Creative Software Stack
              </h3>
              
              <div className="flex flex-wrap gap-2.5 mt-4">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1.5 border-2 border-black rounded-lg text-xs font-mono font-black text-black ${
                      tech.category === "tech" 
                        ? "bg-cyan-200 hover:bg-cyan-300" 
                        : "bg-pink-200 hover:bg-pink-300"
                    } transition-colors select-none`}
                  >
                    {tech.category === "tech" ? "💻" : "🎨"} {tech.name}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section id="projects" className="py-16 px-4 border-t-3 border-black">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-black text-black dark:text-white mb-3">
                Featured Projects
              </h2>
              <p className="text-neutral-600 dark:text-neutral-300 max-w-md text-sm md:text-base">
                Explore case-studies showing visual design, social campaigns, and high-performance websites.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 border-2 border-black p-1 bg-white dark:bg-neutral-800 rounded-lg">
              {["all", "marketing", "social", "graphics", "web"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveProjectFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold uppercase rounded transition-all ${
                    activeProjectFilter === filter
                      ? (isPirateMode ? "bg-red-500 text-black" : "bg-cyan-300 text-black")
                      : "hover:bg-black/5 text-black dark:text-white"
                  }`}
                >
                  {filter === "all" ? "All Projects" : getCategoryLabel(filter)}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                className="bg-white dark:bg-neutral-900 border-3 border-black neo-shadow-black rounded-2xl overflow-hidden flex flex-col h-full hover:translate-y-[-2px] transition-all"
              >
                {/* Visual Header representing mockups */}
                <div className={`p-6 border-b-3 border-black flex flex-col justify-between aspect-[16/9] relative overflow-hidden ${project.color}`}>
                  {/* Absolute subtle background illustration */}
                  <div className="absolute right-[-10px] bottom-[-20px] opacity-15 pointer-events-none">
                    <Layers2 className="w-48 h-48 text-black" />
                  </div>

                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 bg-black text-white text-[10px] font-mono font-bold uppercase rounded">
                      {getCategoryLabel(project.category)}
                    </span>
                    <span className="text-xs font-mono font-bold text-black opacity-80 uppercase tracking-widest">
                      Arbit Client
                    </span>
                  </div>

                  <div className="z-10 mt-auto">
                    <p className="text-xs font-mono font-black text-black/60 uppercase tracking-widest">
                      {project.tagline}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-display font-black text-black leading-tight mt-1">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project details */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 border border-black rounded text-[10px] font-mono font-bold text-black dark:text-white">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-neutral-500 dark:text-neutral-400">
                      Delivered Successfully
                    </span>
                    <a
                      href="#contact"
                      className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-display font-black border-2 border-black rounded-md neo-shadow-black-sm text-black hover:translate-y-[-1px] transition-all ${
                        isPirateMode ? "bg-red-500" : "bg-cyan-300"
                      }`}
                    >
                      Inquire Similar <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className={`py-16 px-4 border-t-3 border-black ${isPirateMode ? "bg-neutral-950" : "bg-[#fcfbf7]"}`}>
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-black dark:text-white mb-4">
              My Services
            </h2>
            <p className="text-neutral-600 dark:text-neutral-300 text-sm md:text-base">
              Explore high-converting packages engineered to unlock your brand's full digital potential.
            </p>
          </div>

          {/* Interactive List Cards */}
          <div className="space-y-6 max-w-4xl mx-auto">
            {SERVICES.map((service) => {
              const isOpen = expandedService === service.id;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-white dark:bg-neutral-900 border-3 border-black neo-shadow-black rounded-2xl overflow-hidden"
                >
                  
                  {/* Service Header Bar */}
                  <button
                    onClick={() => setExpandedService(isOpen ? null : service.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon container */}
                      <div className={`p-3 border-2 border-black rounded-xl neo-shadow-black-sm text-black ${service.color}`}>
                        {getIconComponent(service.iconName)}
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-display font-black text-black dark:text-white">
                          {service.title}
                        </h3>
                        <p className="text-xs md:text-sm font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
                          Click to expand deliverables & rates
                        </p>
                      </div>
                    </div>

                    <ChevronDown className={`w-6 h-6 text-black dark:text-white transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* Expandable deliverable drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t-2 border-black bg-neutral-50 dark:bg-neutral-900/50"
                      >
                        <div className="p-6">
                          
                          <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed">
                            {service.description}
                          </p>

                          <div className="mb-6">
                            <h4 className="font-display font-black text-sm text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
                              What's Included:
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {service.bullets.map((bullet, bIdx) => (
                                <div key={bIdx} className="flex items-center gap-2 bg-white dark:bg-neutral-800 p-2.5 border border-black rounded-lg">
                                  <div className="w-5 h-5 border border-black rounded bg-yellow-300 flex items-center justify-center flex-shrink-0">
                                    <Check className="w-3 text-black stroke-[3]" />
                                  </div>
                                  <span className="text-xs font-mono font-bold text-black dark:text-white">
                                    {bullet}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-black/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <span className="text-xs font-mono font-bold text-neutral-500 dark:text-neutral-400">
                              🤝 Ready to launch this campaign?
                            </span>
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                              <button
                                onClick={() => handleInquireService(service.title)}
                                className={`w-full sm:w-auto text-center px-4 py-2 text-xs font-display font-black border-2 border-black rounded-lg neo-shadow-black-sm text-black ${service.color}`}
                              >
                                Ask About This
                              </button>
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT / CALL TO ACTION */}
      <section id="contact" className="py-16 px-4 border-t-3 border-black bg-yellow-300 text-black">
        <div className="max-w-5xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content CTA */}
            <div className="lg:col-span-5 text-left">
              <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight leading-tight mb-4">
                Let's Build Something Amazing Together!
              </h2>
              <p className="text-sm md:text-base text-neutral-800 leading-relaxed mb-6">
                {PERSONAL_INFO.contactDescription}
              </p>

              {/* Connected CTA Links (Strictly WhatsApp, Facebook, LinkedIn) */}
              <div className="space-y-3">
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-3 bg-white hover:bg-neutral-50 p-3 border-2 border-black rounded-xl neo-shadow-black-sm transition-all"
                >
                  <div className="p-2 bg-emerald-400 border border-black rounded-lg">
                    <MessageSquare className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase font-black text-neutral-500 leading-none">WhatsApp Quickchat</p>
                    <span className="font-display font-bold text-sm text-black">Message on WhatsApp</span>
                  </div>
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-3 bg-white hover:bg-neutral-50 p-3 border-2 border-black rounded-xl neo-shadow-black-sm transition-all"
                >
                  <div className="p-2 bg-blue-500 border border-black rounded-lg">
                    <Linkedin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase font-black text-neutral-500 leading-none">LinkedIn Network</p>
                    <span className="font-display font-bold text-sm text-black">Connect on LinkedIn</span>
                  </div>
                </a>

                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-3 bg-white hover:bg-neutral-50 p-3 border-2 border-black rounded-xl neo-shadow-black-sm transition-all"
                >
                  <div className="p-2 bg-blue-600 border border-black rounded-lg">
                    <Facebook className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase font-black text-neutral-500 leading-none">Facebook Profile</p>
                    <span className="font-display font-bold text-sm text-black">Visit Facebook Page</span>
                  </div>
                </a>
              </div>

            </div>

            {/* Right Interactive Card (Form / Meeting booker) */}
            <div className="lg:col-span-7 bg-white p-6 border-3 border-black neo-shadow-black rounded-2xl relative">
              <h3 className="text-xl font-display font-black mb-1 text-black">
                Send a Message
              </h3>
              <p className="font-mono text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-6">
                No intermediate signups, send directly
              </p>

              {formSubmitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 border-3 border-black bg-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 neo-shadow-black-sm">
                    <Check className="w-8 h-8 text-black stroke-[3]" />
                  </div>
                  <h4 className="text-xl font-display font-black text-black">Message Logged!</h4>
                  <p className="text-sm text-neutral-600 max-w-sm mx-auto mt-2 mb-6">
                    Thank you {formName}. I will reach back to you shortly or you can proceed to WhatsApp to talk immediately!
                  </p>
                  <a
                    href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(`Hi Arbit! I filled out your message form. Let's discuss!`)}`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 border-2 border-black rounded-lg text-sm font-display font-black neo-shadow-black-sm"
                  >
                    Open WhatsApp Fast-Chat <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs font-bold uppercase text-neutral-600 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Tazim"
                        required
                        className="w-full px-4 py-2.5 border-2 border-black rounded-lg focus:outline-none focus:bg-neutral-50 text-black placeholder-neutral-400 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs font-bold uppercase text-neutral-600 mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="e.g. client@brand.com"
                        required
                        className="w-full px-4 py-2.5 border-2 border-black rounded-lg focus:outline-none focus:bg-neutral-50 text-black placeholder-neutral-400 font-mono text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs font-bold uppercase text-neutral-600 mb-1.5">
                      Interested Service
                    </label>
                    <select
                      value={formInquiryType}
                      onChange={(e) => setFormInquiryType(e.target.value)}
                      className="w-full px-4 py-2.5 border-2 border-black rounded-lg focus:outline-none focus:bg-neutral-50 text-black font-mono text-sm bg-white"
                    >
                      <option value="SMM">Social Media Management</option>
                      <option value="MetaAds">Facebook Ads Management</option>
                      <option value="Design">Graphic & Brand Identity Design</option>
                      <option value="Web">Website & Landing Page Dev</option>
                      <option value="Video">Video Editing & Reels</option>
                      <option value="Other">Custom Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-xs font-bold uppercase text-neutral-600 mb-1.5">
                      Your Message Description
                    </label>
                    <textarea
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Hi Arbit, let's launch a social campaign or build our company website..."
                      required
                      rows={4}
                      className="w-full px-4 py-2.5 border-2 border-black rounded-lg focus:outline-none focus:bg-neutral-50 text-black placeholder-neutral-400 font-mono text-sm"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-cyan-300 hover:bg-cyan-200 text-black border-3 border-black neo-shadow-black-sm rounded-lg font-display font-black text-sm hover:translate-y-[-1px] transition-all cursor-pointer"
                  >
                    Send Message Log
                  </button>
                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* RE-ENGAGEMENT CTA PANEL */}
      <section className="py-12 px-4 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto border-2 border-neutral-800 p-8 rounded-2xl bg-neutral-900/50">
          <h3 className="text-2xl md:text-3xl font-display font-black text-yellow-400 mb-3">
            {PERSONAL_INFO.contactCTA}
          </h3>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto mb-6">
            Book a free, zero-obligation digital strategy call to review your active funnels.
          </p>
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black rounded-lg font-display font-black text-sm md:text-base neo-shadow-black transition-all active:translate-y-0.5"
          >
            Book a Free Consultation <Calendar className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-4 bg-neutral-950 text-neutral-400 text-center border-t-3 border-black">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-6">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-red-600 text-black text-lg font-display font-black border-2 border-black">
              MD
            </div>
            <span className="font-display font-bold text-white text-base">
              MD Arbit Islam Tazim
            </span>
          </div>

          {/* Inspirational Quote */}
          <p className="font-mono text-xs md:text-sm italic tracking-wide text-neutral-300 max-w-xl">
            "{PERSONAL_INFO.quote}"
          </p>

          {/* Footer menu links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono uppercase tracking-widest font-bold">
            <a href="#home" className="hover:text-white transition-all">Home</a>
            <span>•</span>
            <a href="#about" className="hover:text-white transition-all">About</a>
            <span>•</span>
            <a href="#journey" className="hover:text-white transition-all">Journey</a>
            <span>•</span>
            <a href="#skills" className="hover:text-white transition-all">Skills</a>
            <span>•</span>
            <a href="#projects" className="hover:text-white transition-all">Projects</a>
            <span>•</span>
            <a href="#services" className="hover:text-white transition-all">Services</a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-all">Contact</a>
          </div>

          <div className="border-t border-neutral-800 w-full pt-6 mt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-600">
            <span>© 2026 MD Arbit Islam Tazim. All rights reserved.</span>
            <span className="flex items-center gap-1.5">
              Made from Bangladesh 🇧🇩 with Passion
            </span>
          </div>

        </div>
      </footer>

      {/* FIXED WHATSAPP FLOATING ACTION BUTTON (FAB) */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group"
      >
        {/* Interactive hover tooltip speech-bubble */}
        <div className="hidden md:block opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
          <div className="bg-black text-white text-xs font-mono font-bold px-3 py-2 border-2 border-white rounded-xl whitespace-nowrap shadow-lg relative">
            Chat with Tazim instantly! 💬
            {/* Tiny speech bubble pointer arrow */}
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-6 border-l-black"></div>
          </div>
        </div>

        {/* The FAB Circle Link */}
        <a
          href={SOCIAL_LINKS.whatsapp}
          target="_blank"
          referrerPolicy="no-referrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white border-3 border-black rounded-full neo-shadow-black neo-shadow-hover transition-all relative"
          aria-label="Chat with Tazim on WhatsApp"
        >
          {/* Pulsing notification warning dot */}
          <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 border border-black"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500 border border-black"></span>
          </span>

          {/* Inline SVG representing the crisp official WhatsApp brand logo */}
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.752.002-2.607-1.01-5.059-2.85-6.902C16.645 4.108 14.197 3.09 11.6 3.09c-5.443 0-9.87 4.373-9.874 9.755-.001 1.742.476 3.442 1.385 4.957l-.952 3.478 3.585-.929zm12.308-5.305c-.328-.164-1.94-.959-2.241-1.07-.301-.109-.52-.164-.738.164-.219.329-.848 1.07-1.039 1.29-.19.219-.383.246-.71.082-.328-.164-1.383-.51-2.634-1.627-.973-.867-1.63-1.94-1.821-2.268-.19-.328-.02-.505.144-.668.148-.146.328-.383.493-.575.164-.192.219-.329.328-.548.11-.219.055-.411-.027-.575-.082-.164-.738-1.782-1.01-2.439-.266-.64-.537-.553-.738-.564-.191-.01-.41-.01-.629-.01s-.574.083-.874.412c-.301.329-1.147 1.123-1.147 2.74 0 1.617 1.174 3.18 1.339 3.401.164.22 2.313 3.532 5.6 4.953.782.339 1.393.541 1.871.693.786.25 1.5.214 2.064.13.629-.094 1.94-.794 2.214-1.533.275-.739.275-1.371.192-1.502-.083-.131-.302-.213-.63-.377z" />
          </svg>
        </a>
      </motion.div>

    </div>
  );
}
