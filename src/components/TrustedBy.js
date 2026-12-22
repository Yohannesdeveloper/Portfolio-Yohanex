import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Activity, Building2, Coffee, Cpu, Globe, Layers, Music, ShieldCheck, Sparkles, } from "lucide-react";
const trustedBrands = [
    { name: "Strata ERP", tagline: "Enterprise Suite", icon: Layers },
    { name: "Hustle X", tagline: "SaaS & Bots", icon: Cpu },
    { name: "Tenadam", tagline: "AI Wellness", icon: Activity },
    { name: "Waka Nexus", tagline: "Global Arts", icon: Globe },
    { name: "Bright Café", tagline: "Hospitality", icon: Coffee },
    { name: "Luxora", tagline: "AR Commerce", icon: Sparkles },
    { name: "Ray Band", tagline: "Entertainment", icon: Music },
    { name: "Nash Dental", tagline: "Healthcare", icon: ShieldCheck },
    { name: "Aspio", tagline: "Team Workspace", icon: Building2 },
];
const TrustedBy = () => {
    return (_jsx("section", { "aria-label": "Trusted By", className: "py-12 px-5 sm:px-8 md:px-14 bg-white dark:bg-black text-black dark:text-white border-y border-black/5 dark:border-white/10 overflow-hidden", children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [_jsx("p", { className: "text-center text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-8", children: "Trusted By Innovative Teams & Brands" }), _jsx("div", { className: "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]", children: _jsx("div", { className: "marquee-track overflow-hidden py-1", children: _jsx("div", { className: "flex w-max gap-6 sm:gap-10 animate-marquee-ltr items-center", children: [...trustedBrands, ...trustedBrands].map((brand, idx) => {
                                const Icon = brand.icon;
                                return (_jsxs("div", { className: "group flex items-center gap-3 px-5 py-3 rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] hover:border-pink-500/40 dark:hover:border-cyan-400/40 transition-all duration-300 shrink-0", children: [_jsx("span", { className: "w-9 h-9 rounded-xl flex items-center justify-center bg-black/[0.05] dark:bg-white/[0.07] text-gray-700 dark:text-cyan-400 group-hover:scale-110 transition-transform", children: _jsx(Icon, { className: "w-4 h-4" }) }), _jsxs("div", { className: "leading-tight", children: [_jsx("div", { className: "text-sm sm:text-base font-extrabold tracking-tight text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-cyan-300 transition-colors", children: brand.name }), _jsx("div", { className: "text-[11px] font-medium text-gray-500 dark:text-gray-400", children: brand.tagline })] })] }, `${brand.name}-${idx}`));
                            }) }) }) })] }) }));
};
export default TrustedBy;
