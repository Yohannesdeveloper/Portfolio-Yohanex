import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  Crown,
  Database,
  Factory,
  Laptop,
  Layers,
  Palette,
  Rocket,
  Send,
  ShoppingCart,
  Store,
  Tag,
  Wrench,
} from "lucide-react";

type PricingTab = "Packages" | "Starting Prices" | "Maintenance";

const PRICING_TABS: {
  id: PricingTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "Packages", label: "Packages", icon: Layers },
  { id: "Starting Prices", label: "Starting Prices", icon: Tag },
  { id: "Maintenance", label: "Maintenance", icon: Wrench },
];

const packages = [
  {
    name: "Starter",
    icon: Rocket,
    color: "from-pink-500 to-purple-500",
    darkColor: "dark:from-cyan-400 dark:to-blue-500",
    border:
      "border-black/10 hover:border-pink-500/60 dark:border-white/15 dark:hover:border-cyan-400/60",
    price: "25,000 – 60,000",
    bestFor: "Individuals & small businesses",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Contact form & WhatsApp",
      "Google Maps & Basic SEO",
      "SSL certificate & 2 wks support",
    ],
  },
  {
    name: "Professional",
    icon: Building2,
    popular: true,
    color: "from-purple-500 to-pink-500",
    darkColor: "dark:from-blue-500 dark:to-cyan-400",
    border:
      "border-pink-500/50 dark:border-cyan-400/50 ring-1 ring-pink-500/20 dark:ring-cyan-400/20",
    price: "60,000 – 150,000",
    bestFor: "SMEs & growing businesses",
    features: [
      "Everything in Starter",
      "Custom UI/UX (up to 15 pages)",
      "CMS / Admin panel & Blog",
      "Portfolio, Gallery & Booking",
      "Advanced SEO & Analytics",
    ],
  },
  {
    name: "Business Pro",
    icon: Factory,
    color: "from-pink-400 to-indigo-500",
    darkColor: "dark:from-teal-400 dark:to-blue-500",
    border:
      "border-black/10 hover:border-indigo-500/60 dark:border-white/15 dark:hover:border-teal-400/60",
    price: "150,000 – 400,000",
    bestFor: "Medium to large businesses",
    features: [
      "Everything in Professional",
      "User accounts & Custom dashboards",
      "Chapa / Telebirr payments",
      "Email automation & APIs",
      "Multi-language & Hardened security",
    ],
  },
  {
    name: "Enterprise",
    icon: Crown,
    color: "from-rose-500 to-purple-500",
    darkColor: "dark:from-cyan-400 dark:to-indigo-500",
    border:
      "border-black/10 hover:border-rose-500/60 dark:border-white/15 dark:hover:border-indigo-400/60",
    price: "400,000 – 1,500,000+",
    bestFor: "Large organizations & custom systems",
    features: [
      "Fully custom web application",
      "AI features & ERP/CRM integration",
      "Multi-role dashboards & Analytics",
      "Staff training & Priority support",
      "Ongoing maintenance SLA",
    ],
  },
];

const maintenance = [
  {
    plan: "Basic",
    price: "2,000 – 5,000",
    desc: "Essential uptime & security",
    items: ["Monthly backups", "SSL & security checks", "Minor text/image edits"],
  },
  {
    plan: "Standard",
    price: "5,000 – 10,000",
    desc: "Ideal for active business sites",
    items: [
      "Weekly backups & updates",
      "Performance monitoring",
      "Content updates & bug fixes",
    ],
  },
  {
    plan: "Premium",
    price: "10,000 – 25,000+",
    desc: "Dedicated priority engineering",
    items: [
      "Daily backups & 24/7 monitoring",
      "Priority feature enhancements",
      "Direct developer support",
    ],
  },
];

const projectPrices = [
  {
    project: "Landing Page",
    scope: "High-converting single page",
    price: "15,000",
    icon: Laptop,
  },
  {
    project: "Portfolio Website",
    scope: "Personal brand & showcase",
    price: "20,000",
    icon: Palette,
  },
  {
    project: "QR Menu & Restaurant",
    scope: "Digital menu & ordering",
    price: "45,000",
    icon: Store,
  },
  {
    project: "Business & Clinic Site",
    scope: "Corporate or medical portal",
    price: "55,000",
    icon: Briefcase,
  },
  {
    project: "Telegram Bot & Channel",
    scope: "Automated applicant & client flows",
    price: "65,000",
    icon: Send,
  },
  {
    project: "AI Chatbot Assistant",
    scope: "24/7 smart support & lead capture",
    price: "85,000",
    icon: Bot,
  },
  {
    project: "E-commerce Platform",
    scope: "Chapa / Telebirr & inventory",
    price: "120,000",
    icon: ShoppingCart,
  },
  {
    project: "SaaS & Booking Platform",
    scope: "Multi-user workspace & auth",
    price: "180,000",
    icon: CalendarCheck,
  },
  {
    project: "Custom ERP System",
    scope: "Sales, stock, ETB ledger & roles",
    price: "350,000+",
    icon: Database,
  },
];

const Pricing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PricingTab>("Packages");

  return (
    <section
      id="pricing"
      className="relative py-20 px-5 sm:px-8 md:px-14 lg:px-20 bg-white dark:bg-black text-black dark:text-white overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[520px] bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10 space-y-3"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
            Pricing
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Transparent, value-based pricing tailored for the Ethiopian market.
          </p>
        </motion.div>

        {/* Centered Icon Category Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-b border-black/10 dark:border-white/10">
            {PRICING_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="group relative flex flex-col items-center gap-2.5 pb-4 px-2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 dark:from-cyan-400/25 dark:to-blue-500/25 border-pink-500/60 dark:border-cyan-400/60 text-pink-600 dark:text-cyan-300 shadow-lg shadow-pink-500/15 dark:shadow-cyan-500/20 scale-105"
                        : "border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-gray-500 dark:text-gray-400 group-hover:border-black/35 dark:group-hover:border-white/35 group-hover:text-black dark:group-hover:text-white group-hover:scale-105"
                    }`}
                  >
                    <Icon aria-hidden="true" className="w-5 h-5" />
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
                      layoutId="pricingCategoryUnderline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-400 dark:to-blue-500"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "Packages" && (
            <motion.div
              key="packages"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {packages.map((pkg) => {
                const Icon = pkg.icon;
                return (
                  <div
                    key={pkg.name}
                    className={`relative flex flex-col p-6 rounded-2xl bg-white/80 dark:bg-zinc-900/60 backdrop-blur-md shadow-lg hover:shadow-2xl border ${pkg.border} transition-all duration-300 hover:-translate-y-1`}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white shadow-md">
                        Popular
                      </span>
                    )}

                    <div className="flex items-center gap-3.5 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${pkg.color} ${pkg.darkColor} flex items-center justify-center text-white shadow-md shrink-0`}
                      >
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold leading-tight">
                          {pkg.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {pkg.bestFor}
                        </p>
                      </div>
                    </div>

                    <div className="mb-5 pb-4 border-b border-black/5 dark:border-white/10">
                      <span className="text-lg font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
                        {pkg.price} ETB
                      </span>
                    </div>

                    <ul className="flex-1 space-y-2.5 mb-6">
                      {pkg.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs sm:text-sm">
                          <Check
                            aria-hidden="true"
                            className="w-4 h-4 mt-0.5 text-pink-500 dark:text-cyan-400 shrink-0"
                          />
                          <span
                            className={
                              feature.startsWith("Everything")
                                ? "font-semibold"
                                : "text-gray-700 dark:text-gray-300"
                            }
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      data-magnetic
                      className={`block text-center py-2.5 rounded-xl bg-gradient-to-r ${pkg.color} ${pkg.darkColor} text-white text-sm font-semibold shadow-md hover:opacity-90 transition`}
                    >
                      Get Started
                    </a>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "Starting Prices" && (
            <motion.div
              key="starting-prices"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto"
            >
              {projectPrices.map((p) => {
                const Icon = p.icon;
                return (
                  <a
                    key={p.project}
                    href="#contact"
                    data-magnetic
                    className="group flex items-center gap-3.5 p-4 rounded-2xl bg-white/80 dark:bg-zinc-900/60 backdrop-blur-md border border-black/10 dark:border-white/15 shadow-md hover:border-pink-400/60 dark:hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-pink-500 dark:text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate group-hover:text-pink-600 dark:group-hover:text-cyan-300 transition-colors">
                        {p.project}
                      </h3>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                        {p.scope}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-bold text-sm bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent whitespace-nowrap">
                        {p.price} ETB
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-3.5 h-3.5 text-gray-400 group-hover:text-pink-500 dark:group-hover:text-cyan-400 transition-colors"
                      />
                    </div>
                  </a>
                );
              })}
            </motion.div>
          )}

          {activeTab === "Maintenance" && (
            <motion.div
              key="maintenance"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {maintenance.map((m) => (
                <div
                  key={m.plan}
                  className="flex flex-col p-6 rounded-2xl bg-white/80 dark:bg-zinc-900/60 backdrop-blur-md shadow-lg border border-black/10 dark:border-white/15 hover:border-pink-500/60 dark:hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-pink-500 dark:text-cyan-400">
                      <Wrench aria-hidden="true" className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold leading-tight">
                        {m.plan}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {m.desc}
                      </p>
                    </div>
                  </div>

                  <p className="text-lg font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent mb-4 pb-4 border-b border-black/5 dark:border-white/10">
                    {m.price} ETB/mo
                  </p>

                  <ul className="flex-1 space-y-2 mb-5">
                    {m.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300"
                      >
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 mt-0.5 text-pink-500 dark:text-cyan-400 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    data-magnetic
                    className="block text-center py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white text-sm font-semibold shadow-md hover:opacity-90 transition"
                  >
                    Get Started
                  </a>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Pricing;
