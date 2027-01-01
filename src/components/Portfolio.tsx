import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Bot,
  Clapperboard,
  Cpu,
  CreditCard,
  Eye,
  Flame,
  Globe,
  HeartPulse,
  Layers,
  LayoutGrid,
  Palette,
  Radio,
  Send,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ProjectCategory =
  | "All"
  | "ERP"
  | "SaaS"
  | "Hospitality"
  | "Creative"
  | "Health"
  | "Culture";

interface CategoryConfig {
  id: ProjectCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  featuredId?: string;
  eyebrow?: string;
}

interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  link?: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  highlights?: { label: string; value: string }[];
}

interface MediaItem {
  src: string;
  alt: string;
  tag: string;
  category?: "YouTube" | "Storytelling" | "Branding";
}

type ThumbnailCategory = "All" | "YouTube" | "Storytelling" | "Branding";

const THUMBNAIL_TABS: {
  id: ThumbnailCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "All", label: "All", icon: LayoutGrid },
  { id: "YouTube", label: "YouTube", icon: Flame },
  { id: "Storytelling", label: "Storytelling", icon: Clapperboard },
  { id: "Branding", label: "Branding", icon: Palette },
];

const CATEGORY_TABS: CategoryConfig[] = [
  { id: "All", label: "All", icon: LayoutGrid },
  {
    id: "ERP",
    label: "ERP",
    icon: Layers,
    featuredId: "strata-erp",
    eyebrow: "Enterprise Resource Planning",
  },
  {
    id: "SaaS",
    label: "SaaS",
    icon: Cpu,
    featuredId: "hustle-x",
    eyebrow: "Automation & Freelance SaaS",
  },
  {
    id: "Hospitality",
    label: "Hospitality",
    icon: UtensilsCrossed,
    featuredId: "bright-cafe",
    eyebrow: "Dining & Digital Menus",
  },
  {
    id: "Creative",
    label: "Creative",
    icon: Palette,
    featuredId: "luxora",
    eyebrow: "Brand & Interactive Design",
  },
  {
    id: "Health",
    label: "Health",
    icon: HeartPulse,
    featuredId: "tenadam",
    eyebrow: "AI Wellness & Healthcare",
  },
  {
    id: "Culture",
    label: "Culture",
    icon: Globe,
    featuredId: "waka-nexus",
    eyebrow: "Arts, Heritage & Community",
  },
];

const projects: ProjectItem[] = [
  {
    id: "hustle-x",
    title: "Hustle X",
    subtitle: "Automation & Community Platform",
    description:
      "HustleX is a platform that helps freelancers and hustlers automate tasks, grow communities, and manage projects efficiently via web, mobile apps, and Telegram bots.",
    image: "/Images/Screenshot 2026-01-19 232920.png",
    link: "https://hustlexet.com/",
    category: "SaaS",
    tags: ["SaaS", "Automation", "Telegram Bots"],
    highlights: [
      { label: "Platforms", value: "Web & Mobile" },
      { label: "Integrations", value: "Telegram Bots" },
      { label: "Workflow", value: "Task Automation" },
      { label: "Ecosystem", value: "Community Growth" },
    ],
  },
  {
    id: "strata-erp",
    title: "Strata ERP",
    subtitle: "ERP Workspace · v2.4",
    description:
      "Everything in its place. Sales, stock, purchasing and money — one calm, balanced enterprise workspace featuring real-time ETB balance sheets, inventory tracking, and role-based access.",
    image: "/Images/StrataERP.jpg",
    link: "https://erp-1st.vercel.app/login",
    category: "ERP",
    tags: ["ERP System", "Finance & ETB", "Inventory", "Workspace UI"],
    highlights: [
      { label: "Sales Posted", value: "Live Ledger" },
      { label: "Stock on Hand", value: "Unit Control" },
      { label: "Balance Sheet", value: "ETB Currency" },
      { label: "Purchasing", value: "Balanced Flow" },
    ],
  },
  {
    id: "bright-cafe",
    title: "Bright Cafe & Restaurant",
    subtitle: "Hospitality Flagship",
    description:
      "Modern restaurant with QR digital menu, online ordering, live piano nights, and a premium dining experience.",
    image: "/Images/ProjectBrightCafe.jpg",
    link: "https://bright-cafe-and-restaurant.vercel.app/",
    category: "Hospitality",
    tags: ["QR Menu", "Hospitality", "Ordering"],
    highlights: [
      { label: "Dining", value: "QR Digital Menu" },
      { label: "Orders", value: "Online Ordering" },
      { label: "Events", value: "Live Piano Nights" },
      { label: "Brand", value: "Full Identity" },
    ],
  },
  {
    id: "tenadam",
    title: "Tenadam",
    subtitle: "AI Wellness Platform",
    description:
      "Tenadam is an AI-powered wellness platform that helps users monitor their physical and mental well-being through personalized health insights, stress tracking, and nutrition guidance.",
    image: "/Images/Screenshot (4).png",
    link: "https://tenadam.vercel.app/",
    category: "Health",
    tags: ["AI Wellness", "Health Tech", "Analytics"],
    highlights: [
      { label: "Intelligence", value: "AI Insights" },
      { label: "Tracking", value: "Stress & Mood" },
      { label: "Guidance", value: "Nutrition Plans" },
      { label: "Focus", value: "Holistic Care" },
    ],
  },
  {
    id: "luxora",
    title: "Luxora",
    subtitle: "AI & AR Commerce",
    description:
      "AI-powered e-commerce platform with augmented reality product preview, seamless checkout, and a futuristic shopping experience.",
    image: "/Images/ProjectLuxora.jpg",
    link: "https://luxora-e-commerce-nine.vercel.app/",
    category: "Creative",
    tags: ["E-Commerce", "AR Preview", "AI"],
    highlights: [
      { label: "Preview", value: "Augmented Reality" },
      { label: "Discovery", value: "AI Curation" },
      { label: "Checkout", value: "Seamless Flow" },
      { label: "Aesthetic", value: "Futuristic UI" },
    ],
  },
  {
    id: "waka-nexus",
    title: "Waka Nexus",
    subtitle: "International Art Platform",
    description:
      "WAKA Nexus is an international cultural platform organizing visual art exhibitions and professionally governed art competitions across multiple countries.",
    image: "/Images/Screenshot (291).png",
    link: "https://waka-nexus.vercel.app/",
    category: "Culture",
    tags: ["Exhibitions", "Global Platform", "Art"],
    highlights: [
      { label: "Scope", value: "Multi-Country" },
      { label: "Events", value: "Art Exhibitions" },
      { label: "Governance", value: "Juried Contests" },
      { label: "Community", value: "Visual Artists" },
    ],
  },
  {
    id: "delphi",
    title: "Delphi",
    subtitle: "Live Prediction Exchange",
    description:
      "A live trading prediction exchange with ETB market balances, real-time probability history charts, Yes/No share trading, leaderboard rankings, and an integrated automated bot.",
    image: "/Images/Delphi.jpg",
    link: "https://delphi-omega-eight.vercel.app/",
    category: "SaaS",
    tags: ["Prediction Market", "Trading Bot", "ETB Exchange"],
  },
  {
    id: "aspio",
    title: "Aspio",
    description:
      "Aspio is a modern task management platform with real-time collaboration, multi-workspace support, and secure team workflows, built with Next.js and Supabase.",
    image: "/Images/Screenshot 2026-06-03 181839.png",
    link: "https://my-project-jade-iota.vercel.app/",
    category: "SaaS",
    tags: ["Next.js", "Supabase", "Collaboration"],
  },
  {
    id: "habesha-kurt-bet",
    title: "Habesha Kurt Bet",
    description:
      "Premium Ethiopian restaurant showcasing traditional cuisine with a modern digital experience.",
    image: "/Images/ProjectKurtBet.jpg",
    link: "https://kurt-bet.vercel.app/",
    category: "Hospitality",
    tags: ["Culinary", "Brand Web", "Menu"],
  },
  {
    id: "brew-and-bliss",
    title: "Brew & Bliss",
    description:
      "Artisanal coffee shop website with an interactive QR digital menu, story showcase, and seamless browsing experience.",
    image: "/Images/ProjectBrewAndBliss.jpg",
    link: "https://qr-cafe-five.vercel.app/",
    category: "Hospitality",
    tags: ["Coffee", "QR Menu", "UI/UX"],
  },
  {
    id: "moon-dancer",
    title: "Moon Dancer",
    description:
      "Creative and visually captivating portfolio with fluid interactions and a unique artistic vibe.",
    image: "/Images/Moondancer (1).png",
    link: "https://nike-sigma-ruby.vercel.app/",
    category: "Creative",
    tags: ["Interactive", "Motion", "Showcase"],
  },
  {
    id: "moonlight",
    title: "Moonlight",
    description:
      "Elegant and immersive web experience with a sleek design, smooth animations, and a modern aesthetic.",
    image: "/Images/Moonlight.png",
    link: "https://universe-beryl-eight.vercel.app/",
    category: "Creative",
    tags: ["Immersive", "3D Feel", "Modern UI"],
  },
  {
    id: "ray-entertainment",
    title: "Ray Entertainment & Promotion",
    description:
      "World-class live band entertainment and music academy. Premium live performances, music education, and seamless event booking.",
    image: "/Images/ProjectRayBand.jpg",
    link: "https://ray-band.vercel.app/",
    category: "Creative",
    tags: ["Music", "Booking", "Entertainment"],
  },
  {
    id: "nash-dental",
    title: "Nash Dental Clinic",
    description:
      "Nash Dental Clinic offers expert, compassionate dental care with a focus on your smile and comfort.",
    image: "/Images/Project3.png",
    link: "https://nash-dental-clinic-obwt.vercel.app/",
    category: "Health",
    tags: ["Healthcare", "Clinic", "Appointments"],
  },
  {
    id: "trainer",
    title: "Trainer",
    description:
      "Unlock your full potential with personalized training from a dedicated sports coach.",
    image: "/Images/Project2.png",
    link: "https://fitness-website-omega-five.vercel.app/",
    category: "Health",
    tags: ["Fitness", "Coaching", "Landing"],
  },
  {
    id: "tonetor-eteal",
    title: "Tonetor Eteal",
    description:
      "Celebrate tradition and creativity with vibrant cultural entertainment that inspires and connects.",
    image: "/Images/Screenshot (235).png",
    link: "https://tonetor.vercel.app/",
    category: "Culture",
    tags: ["Culture", "Media", "Community"],
  },
  {
    id: "eteal-ze-orthodox",
    title: "Eteal Ze Ortohdox",
    description:
      "Discover faith, tradition, and wisdom through timeless Orthodox spiritual teachings and practices.",
    image: "/Images/Screenshot (249).png",
    link: "https://cultural-website-beta.vercel.app/",
    category: "Culture",
    tags: ["Heritage", "Spiritual", "Editorial"],
  },
];

const thumbnails: MediaItem[] = [
  { src: "/Images/T1.png", alt: "Thumbnail Design 01", tag: "YouTube CTR", category: "YouTube" },
  { src: "/Images/T2.png", alt: "Thumbnail Design 02", tag: "Visual Hook", category: "YouTube" },
  { src: "/Images/Thumbnail 3.jpg", alt: "Thumbnail Design 03", tag: "Storytelling", category: "Storytelling" },
  { src: "/Images/Thumbnail 4.png", alt: "Thumbnail Design 04", tag: "High Contrast", category: "Branding" },
  { src: "/Images/Thumbnail 5.jpg", alt: "Thumbnail Design 05", tag: "Creator Brand", category: "Branding" },
  { src: "/Images/Thumbnail 6.jpg", alt: "Thumbnail Design 06", tag: "Editorial", category: "Storytelling" },
];

const businessCards: MediaItem[] = [
  {
    src: "/Images/BusinessCardHustleXFront.jpg",
    alt: "HustleX — Front",
    tag: "Front Face",
  },
  {
    src: "/Images/BusinessCardHustleXBack.jpg",
    alt: "HustleX — Back",
    tag: "Back Face",
  },
  {
    src: "/Images/BusinessCardBrightCafeFront.jpg",
    alt: "Bright Café & Restaurant — Front",
    tag: "Front Face",
  },
  {
    src: "/Images/BusinessCardBrightCafeBack.jpg",
    alt: "Bright Café & Restaurant — Back",
    tag: "Back Face",
  },
];

interface ChatbotItem {
  id: string;
  title: string;
  handle: string;
  url: string;
  type: "Channel" | "Bot";
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const chatbots: ChatbotItem[] = [
  {
    id: "hustlex-channel",
    title: "Automated HustleX Channel",
    handle: "t.me/HustleXeth",
    url: "https://t.me/HustleXeth",
    type: "Channel",
    description:
      "Automated Telegram channel broadcasting curated freelance gigs, updates, and community opportunities in real time.",
    tags: ["Telegram Channel", "Auto-Broadcast", "HustleX"],
    icon: Radio,
  },
  {
    id: "hustlex-applicant-bot",
    title: "Automated HustleX Applicant Bot",
    handle: "@HustleXet_bot",
    url: "https://t.me/HustleXet_bot",
    type: "Bot",
    description:
      "Interactive Telegram bot guiding freelancers and applicants through onboarding, profile setup, and instant job applications.",
    tags: ["Telegram Bot", "Applicant Flow", "Automation"],
    icon: Bot,
  },
  {
    id: "hustlex-client-bot",
    title: "Automated HustleX Client Bot",
    handle: "@HustleXeth_bot",
    url: "https://t.me/HustleXeth_bot",
    type: "Bot",
    description:
      "Automated client-facing bot for posting projects, managing requests, and connecting with vetted talent seamlessly.",
    tags: ["Telegram Bot", "Client Workflow", "HustleX"],
    icon: Send,
  },
];

interface PreviewState {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  link?: string;
  tags?: string[];
}

const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeThumbCategory, setActiveThumbCategory] =
    useState<ThumbnailCategory>("All");
  const [previewItem, setPreviewItem] = useState<PreviewState | null>(null);

  const activeCategoryConfig = useMemo(
    () => CATEGORY_TABS.find((tab) => tab.id === activeCategory),
    [activeCategory]
  );

  // Featured project strictly depends on the selected category; "All" shows none.
  const featuredProject = useMemo(() => {
    if (activeCategory === "All" || !activeCategoryConfig?.featuredId) {
      return null;
    }
    return projects.find((p) => p.id === activeCategoryConfig.featuredId) ?? null;
  }, [activeCategory, activeCategoryConfig]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Two-row 6 + 6 marquee slices for the "All" showcase
  const marqueeRow1 = useMemo(() => projects.slice(0, 6), []);
  const marqueeRow2 = useMemo(() => projects.slice(6, 12), []);

  const filteredThumbnails = useMemo(() => {
    if (activeThumbCategory === "All") return thumbnails;
    return thumbnails.filter((t) => t.category === activeThumbCategory);
  }, [activeThumbCategory]);

  useEffect(() => {
    if (!previewItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".gsap-portfolio-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const renderProjectCard = (project: ProjectItem, keyPrefix: string) => (
    <article
      key={`${keyPrefix}-${project.id}`}
      className="group relative flex flex-col rounded-2xl border border-black/10 dark:border-white/15 bg-white/85 dark:bg-zinc-900/70 backdrop-blur-md shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
    >
      {/* Card Media */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

        {/* Category Badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-white/95 backdrop-blur-md border border-white/15">
          {project.category}
        </span>

        {/* Hover Action Buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            onClick={() =>
              setPreviewItem({
                title: project.title,
                subtitle: project.subtitle ?? project.category,
                description: project.description,
                image: project.image,
                link: project.link,
                tags: project.tags,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-black text-xs font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live site`}
              data-magnetic
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white text-xs font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              Visit
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold tracking-tight group-hover:text-pink-600 dark:group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/5 dark:border-white/10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-gray-700 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Glowing Bottom Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-500 dark:to-indigo-500 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
    </article>
  );

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative min-h-screen bg-white dark:bg-black text-black dark:text-white py-24 px-5 sm:px-8 md:px-14 lg:px-20 overflow-hidden"
    >
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-[460px] h-[460px] rounded-full bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-blue-600/10 via-cyan-400/10 to-purple-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="gsap-portfolio-reveal text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
            My Portfolio
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            Enterprise ERP workspaces, SaaS platforms, hospitality experiences,
            high-converting thumbnails, and tactile brand collateral.
          </p>
        </div>

        {/* Centered Icon Category Tabs (Upwork-inspired clean layout) */}
        <div id="portfolio-websites" className="scroll-mt-28 gsap-portfolio-reveal mb-14">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 md:gap-10 border-b border-black/10 dark:border-white/10">
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className="group relative flex flex-col items-center gap-2.5 pb-4 px-2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 dark:from-cyan-400/25 dark:to-blue-500/25 border-pink-500/60 dark:border-cyan-400/60 text-pink-600 dark:text-cyan-300 shadow-lg shadow-pink-500/15 dark:shadow-cyan-500/20 scale-105"
                        : "border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-gray-500 dark:text-gray-400 group-hover:border-black/35 dark:group-hover:border-white/35 group-hover:text-black dark:group-hover:text-white group-hover:scale-105"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors ${
                      isActive
                        ? "text-pink-600 dark:text-cyan-400"
                        : "text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="portfolioCategoryUnderline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-400 dark:to-blue-500"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Category-Based Featured Spotlight (None when "All" is active) */}
        <AnimatePresence mode="wait">
          {featuredProject && (
            <motion.div
              key={`featured-${featuredProject.id}`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14"
            >
              <div className="relative rounded-3xl border border-black/10 dark:border-white/15 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 dark:from-zinc-900/90 dark:via-zinc-950 dark:to-blue-950/30 shadow-2xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Visual Showcase */}
                  <div
                    onClick={() =>
                      setPreviewItem({
                        title: featuredProject.title,
                        subtitle: featuredProject.subtitle ?? featuredProject.category,
                        description: featuredProject.description,
                        image: featuredProject.image,
                        link: featuredProject.link,
                        tags: featuredProject.tags,
                      })
                    }
                    className="lg:col-span-7 relative group cursor-pointer overflow-hidden bg-slate-950 min-h-[260px] sm:min-h-[340px]"
                  >
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white backdrop-blur-md shadow-lg">
                        <Sparkles className="w-3.5 h-3.5" />
                        Featured {featuredProject.category}
                      </span>
                      {featuredProject.subtitle && (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/60 text-white/90 backdrop-blur-md border border-white/15">
                          {featuredProject.subtitle}
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 dark:bg-black/75 text-black dark:text-white text-xs font-semibold backdrop-blur-md shadow-md group-hover:scale-105 transition-transform">
                      <Eye className="w-3.5 h-3.5" />
                      Click to Inspect
                    </div>
                  </div>

                  {/* Details */}
                  <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-pink-600 dark:text-cyan-400">
                          {activeCategoryConfig?.eyebrow ?? featuredProject.category}
                        </span>
                      </div>

                      <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        {featuredProject.title}
                      </h3>

                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                        {featuredProject.description}
                      </p>

                      {featuredProject.highlights && (
                        <div className="grid grid-cols-2 gap-2.5 pt-1">
                          {featuredProject.highlights.map((stat) => (
                            <div
                              key={stat.label}
                              className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3.5 py-2.5"
                            >
                              <div className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                {stat.label}
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white mt-0.5">
                                {stat.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewItem({
                            title: featuredProject.title,
                            subtitle: featuredProject.subtitle ?? featuredProject.category,
                            description: featuredProject.description,
                            image: featuredProject.image,
                            link: featuredProject.link,
                            tags: featuredProject.tags,
                          })
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white text-sm font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        Inspect Project
                      </button>
                      {featuredProject.link && (
                        <a
                          href={featuredProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-magnetic
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/20 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                        >
                          Visit Live Site
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Portfolio Display: Two-Row 6+6 Opposing Marquee for "All", Filtered Grid for Specific Categories */}
        {activeCategory === "All" ? (
          <div className="space-y-8 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            {/* Row 1: 6 projects moving Left -> Right */}
            <div className="marquee-track overflow-hidden py-2">
              <div className="flex w-max gap-6 animate-marquee-ltr">
                {[...marqueeRow1, ...marqueeRow1].map((project, idx) => (
                  <div
                    key={`row1-${project.id}-${idx}`}
                    className="w-[300px] sm:w-[350px] shrink-0"
                  >
                    {renderProjectCard(project, `r1-${idx}`)}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: 6 projects moving Right -> Left (inverse) */}
            <div className="marquee-track overflow-hidden py-2">
              <div className="flex w-max gap-6 animate-marquee-rtl">
                {[...marqueeRow2, ...marqueeRow2].map((project, idx) => (
                  <div
                    key={`row2-${project.id}-${idx}`}
                    className="w-[300px] sm:w-[350px] shrink-0"
                  >
                    {renderProjectCard(project, `r2-${idx}`)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            key={`grid-${activeCategory}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredProjects.map((project) =>
              renderProjectCard(project, activeCategory)
            )}
          </motion.div>
        )}

        {/* Chatbots & Automation Subsection */}
        <div id="portfolio-chatbots" className="scroll-mt-28 mt-24">
          <div className="gsap-portfolio-reveal text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-cyan-400 dark:to-blue-400">
              Chatbots
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">
              Automated Telegram bots and channels engineered for seamless workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {chatbots.map((bot) => {
              const Icon = bot.icon;
              return (
                <article
                  key={bot.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-black/10 dark:border-white/15 bg-white/85 dark:bg-zinc-900/70 backdrop-blur-md shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
                >
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-pink-500/15 via-purple-500/15 to-indigo-500/15 dark:from-cyan-400/20 dark:to-blue-500/20 border border-pink-500/30 dark:border-cyan-400/30 text-pink-600 dark:text-cyan-300 group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/[0.04] dark:bg-white/[0.07] text-gray-700 dark:text-cyan-300 border border-black/10 dark:border-white/10">
                          {bot.handle}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold tracking-tight group-hover:text-pink-600 dark:group-hover:text-cyan-400 transition-colors">
                          {bot.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                          {bot.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-black/5 dark:border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {bot.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-gray-700 dark:text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={bot.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-magnetic
                        className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                      >
                        Open in Telegram
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Glowing Bottom Accent */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-500 dark:to-indigo-500 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Thumbnails Single-Row Marquee Subsection */}
        <div id="portfolio-thumbnails" className="scroll-mt-28 mt-24">
          <div className="gsap-portfolio-reveal text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-cyan-400 dark:to-blue-400">
              Thumbnails
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">
              Designed to stop the scroll and drive massive clicks.
            </p>
          </div>

          {/* Centered Icon Category Tabs for Thumbnails */}
          <div className="mb-12">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 md:gap-10 border-b border-black/10 dark:border-white/10">
              {THUMBNAIL_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeThumbCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveThumbCategory(tab.id)}
                    className="group relative flex flex-col items-center gap-2.5 pb-4 px-2 cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 dark:from-cyan-400/25 dark:to-blue-500/25 border-pink-500/60 dark:border-cyan-400/60 text-pink-600 dark:text-cyan-300 shadow-lg shadow-pink-500/15 dark:shadow-cyan-500/20 scale-105"
                          : "border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-gray-500 dark:text-gray-400 group-hover:border-black/35 dark:group-hover:border-white/35 group-hover:text-black dark:group-hover:text-white group-hover:scale-105"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors ${
                        isActive
                          ? "text-pink-600 dark:text-cyan-400"
                          : "text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </span>

                    {isActive && (
                      <motion.span
                        layoutId="thumbCategoryUnderline"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-400 dark:to-blue-500"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {activeThumbCategory === "All" ? (
            <div className="[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
              <div className="marquee-track overflow-hidden py-2">
                <div className="flex w-max gap-6 animate-marquee-ltr">
                  {[...thumbnails, ...thumbnails].map((thumb, idx) => (
                    <div
                      key={`thumb-${idx}`}
                      onClick={() =>
                        setPreviewItem({
                          title: thumb.alt,
                          subtitle: thumb.tag,
                          image: thumb.src,
                          tags: ["Thumbnail Design", thumb.tag],
                        })
                      }
                      className="w-[300px] sm:w-[350px] shrink-0 group relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 bg-zinc-950 aspect-video shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                        <div>
                          <span className="block text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                            {thumb.tag}
                          </span>
                          <span className="text-sm font-bold text-white">
                            {thumb.alt}
                          </span>
                        </div>
                        <span className="p-2 rounded-full bg-white/15 text-white backdrop-blur-md">
                          <Eye className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              key={`thumb-grid-${activeThumbCategory}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-7"
            >
              {filteredThumbnails.map((thumb, idx) => (
                <div
                  key={`thumb-filtered-${idx}`}
                  onClick={() =>
                    setPreviewItem({
                      title: thumb.alt,
                      subtitle: thumb.tag,
                      image: thumb.src,
                      tags: ["Thumbnail Design", thumb.tag],
                    })
                  }
                  className="group relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 bg-zinc-950 aspect-video shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                        {thumb.tag}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {thumb.alt}
                      </span>
                    </div>
                    <span className="p-2 rounded-full bg-white/15 text-white backdrop-blur-md">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Business Cards Subsection */}
        <div id="portfolio-business-cards" className="scroll-mt-28 mt-24">
          <div className="gsap-portfolio-reveal text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-pink-600 dark:text-cyan-400 mb-2">
              <CreditCard className="w-4 h-4" />
              Print & Identity
            </div>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-cyan-400 dark:to-blue-400">
              Business Cards
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Custom business card designs crafted for memorable brand impressions.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {businessCards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                onClick={() =>
                  setPreviewItem({
                    title: card.alt,
                    subtitle: card.tag,
                    image: card.src,
                    tags: ["Brand Identity", "Print Design"],
                  })
                }
                className="group relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 bg-white/85 dark:bg-zinc-950 shadow-xl aspect-[4/3] cursor-pointer"
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-full object-contain bg-gray-50 dark:bg-zinc-950 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                      {card.tag}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white">
                      {card.alt}
                    </span>
                  </div>
                  <span className="p-2 rounded-full bg-white/15 text-white backdrop-blur-md">
                    <Eye className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Preview / Lightbox Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-white/15 bg-zinc-950 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-md border border-white/15"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-black max-h-[65vh] overflow-hidden flex items-center justify-center">
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-white/10">
                <div className="space-y-2">
                  {previewItem.subtitle && (
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
                      {previewItem.subtitle}
                    </span>
                  )}
                  <h4 className="text-2xl font-extrabold">{previewItem.title}</h4>
                  {previewItem.description && (
                    <p className="text-sm text-gray-300 max-w-2xl leading-relaxed">
                      {previewItem.description}
                    </p>
                  )}
                  {previewItem.tags && previewItem.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {previewItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-white/10 text-gray-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {previewItem.link && (
                  <a
                    href={previewItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shrink-0 hover:scale-105 transition-transform shadow-lg"
                  >
                    Visit Live Site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
