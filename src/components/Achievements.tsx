import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Cpu,
  Eye,
  LayoutGrid,
  Megaphone,
  Palette,
  Trophy,
  X,
} from "lucide-react";

type CertCategory = "All" | "Tech" | "Design" | "Marketing" | "Hackathon";

interface CertCategoryTab {
  id: CertCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
  category: Exclude<CertCategory, "All">;
}

const CERT_TABS: CertCategoryTab[] = [
  { id: "All", label: "All", icon: LayoutGrid },
  { id: "Tech", label: "Tech", icon: Cpu },
  { id: "Design", label: "Design", icon: Palette },
  { id: "Marketing", label: "Marketing", icon: Megaphone },
  { id: "Hackathon", label: "Hackathon", icon: Trophy },
];

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Artificial Intelligence Fundamentals",
    issuer: "Udacity",
    date: "2025",
    image: "/assets/Achievments/Ai.png",
    category: "Tech",
  },
  {
    id: 2,
    title: "Data Analysis Fundamentals",
    issuer: "Udacity",
    date: "2024",
    image: "/assets/Achievments/data analysis.png",
    category: "Tech",
  },
  {
    id: 3,
    title: "Programming Fundamentals",
    issuer: "Udacity",
    date: "2024",
    image: "/assets/Achievments/programming fundamentals.png",
    category: "Tech",
  },
  {
    id: 4,
    title: "Digital Marketing Fundamentals",
    issuer: "Awaqi",
    date: "2024",
    image: "/assets/Achievments/Digital marketing.png",
    category: "Marketing",
  },
  {
    id: 5,
    title: "Introduction to Photoshop",
    issuer: "Awaqi",
    date: "2024",
    image: "/assets/Achievments/Photoshop.png",
    category: "Design",
  },
  {
    id: 6,
    title: "Professional English",
    issuer: "Awaqi",
    date: "2024",
    image: "/assets/Achievments/Professional english.png",
    category: "Marketing",
  },
  {
    id: 7,
    title: "Wellness Hackathon",
    issuer: "Google Developer Student Clubs",
    date: "2025",
    image: "/assets/Achievments/Wellness hackathon.png",
    category: "Hackathon",
  },
];

const Achievements: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CertCategory>("All");
  const [selected, setSelected] = useState<Certificate | null>(null);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All") return certificates;
    return certificates.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const renderCertCard = (cert: Certificate, key: string, extraClass = "") => (
    <article
      key={key}
      onClick={() => setSelected(cert)}
      className={`${extraClass} group relative flex flex-col rounded-2xl border border-black/10 dark:border-white/15 bg-white/85 dark:bg-zinc-900/70 backdrop-blur-md shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden cursor-pointer`}
    >
      {/* Certificate Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        <img
          src={cert.image}
          alt={cert.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-40 group-hover:opacity-85 transition-opacity duration-300" />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-white/95 backdrop-blur-md border border-white/15">
          {cert.date}
        </span>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-black text-xs font-semibold shadow-lg">
            <Eye className="w-3.5 h-3.5" />
            View Certificate
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-2">
        <h3 className="text-base sm:text-lg font-bold tracking-tight group-hover:text-pink-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-1">
          {cert.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-pink-500 dark:text-cyan-400 shrink-0" />
          <span className="truncate">{cert.issuer}</span>
        </p>
      </div>

      {/* Glowing Bottom Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-500 dark:to-indigo-500 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
    </article>
  );

  return (
    <section
      id="achievements"
      className="py-24 px-5 sm:px-8 md:px-14 lg:px-20 bg-white dark:bg-black text-black dark:text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-3"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
            Achievements & Certifications
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            A showcase of my proudest milestones, technical certifications, and hackathon awards.
          </p>
        </motion.div>

        {/* Centered Icon Category Tabs */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 md:gap-10 border-b border-black/10 dark:border-white/10">
            {CERT_TABS.map((tab) => {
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
                      layoutId="certCategoryUnderline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-400 dark:to-blue-500"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Row Certificates Marquee in "All", Centered Grid when Filtered */}
        {activeCategory === "All" ? (
          <div className="[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="marquee-track overflow-hidden py-3">
              <div className="flex w-max gap-6 animate-marquee-rtl">
                {[...certificates, ...certificates].map((cert, idx) =>
                  renderCertCard(
                    cert,
                    `cert-${cert.id}-${idx}`,
                    "w-[300px] sm:w-[350px] shrink-0"
                  )
                )}
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            key={`cert-grid-${activeCategory}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredCertificates.map((cert) =>
              renderCertCard(cert, `filtered-${cert.id}`)
            )}
          </motion.div>
        )}
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-zinc-950 text-white border border-white/15 rounded-3xl shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-md border border-white/15"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="bg-black max-h-[70vh] flex items-center justify-center overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>
              <div className="p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
                    {selected.issuer} · {selected.date}
                  </span>
                  <h4 className="text-xl font-extrabold mt-1">{selected.title}</h4>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
