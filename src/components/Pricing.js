import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { FaCheck, FaRocket, FaBuilding, FaIndustry, FaCrown, FaWrench, FaLaptopCode, FaPaintBrush, FaBriefcase, FaStore, FaHotel, FaSchool, FaShoppingCart, FaCalendarCheck, FaCode, } from "react-icons/fa";
const packages = [
    {
        name: "Starter",
        icon: _jsx(FaRocket, {}),
        color: "from-pink-500 to-purple-500",
        darkColor: "dark:from-cyan-400 dark:to-blue-500",
        border: "border-pink-500/40 hover:border-pink-500 dark:border-cyan-400/40 dark:hover:border-cyan-400",
        price: "25,000 – 60,000",
        bestFor: "Individuals & small businesses",
        features: [
            "Up to 5 pages",
            "Responsive design",
            "Contact form",
            "WhatsApp integration",
            "Google Maps",
            "Basic SEO",
            "SSL certificate",
            "2 weeks support",
        ],
    },
    {
        name: "Professional",
        icon: _jsx(FaBuilding, {}),
        color: "from-purple-500 to-pink-500",
        darkColor: "dark:from-blue-500 dark:to-cyan-400",
        border: "border-purple-500/40 hover:border-purple-500 dark:border-blue-400/40 dark:hover:border-blue-400",
        price: "60,000 – 150,000",
        bestFor: "SMEs & growing businesses",
        features: [
            "Everything in Starter",
            "Custom UI/UX",
            "CMS/Admin panel",
            "Blog",
            "Portfolio/Gallery",
            "Advanced SEO",
            "Analytics",
            "Booking forms",
            "Up to 15 pages",
        ],
    },
    {
        name: "Business Pro",
        icon: _jsx(FaIndustry, {}),
        color: "from-pink-400 to-indigo-500",
        darkColor: "dark:from-teal-400 dark:to-blue-500",
        border: "border-indigo-500/40 hover:border-indigo-500 dark:border-teal-400/40 dark:hover:border-teal-400",
        price: "150,000 – 400,000",
        bestFor: "Medium to large businesses",
        features: [
            "Everything in Professional",
            "User accounts",
            "Chapa/Telebirr payment integration",
            "Custom dashboards",
            "Email automation",
            "API integrations",
            "Multi-language",
            "Advanced security",
            "Performance optimization",
        ],
    },
    {
        name: "Enterprise",
        icon: _jsx(FaCrown, {}),
        color: "from-rose-500 to-purple-500",
        darkColor: "dark:from-cyan-400 dark:to-indigo-500",
        border: "border-rose-500/40 hover:border-rose-500 dark:border-indigo-400/40 dark:hover:border-indigo-400",
        price: "400,000 – 1,500,000+",
        bestFor: "Large organizations & custom systems",
        features: [
            "Fully custom web application",
            "AI features",
            "ERP/CRM integration",
            "Multi-role dashboards",
            "Reporting & analytics",
            "Staff training",
            "Priority support",
            "Ongoing maintenance",
        ],
    },
];
const maintenance = [
    { plan: "Basic", price: "2,000 – 5,000" },
    { plan: "Standard", price: "5,000 – 10,000" },
    { plan: "Premium", price: "10,000 – 25,000+" },
];
const projectPrices = [
    { project: "Landing Page", price: "15,000", icon: _jsx(FaLaptopCode, {}) },
    { project: "Portfolio Website", price: "20,000", icon: _jsx(FaPaintBrush, {}) },
    { project: "Business Website", price: "35,000", icon: _jsx(FaBriefcase, {}) },
    { project: "Restaurant Website", price: "45,000", icon: _jsx(FaStore, {}) },
    { project: "Hotel Website", price: "60,000", icon: _jsx(FaHotel, {}) },
    { project: "School Website", price: "80,000", icon: _jsx(FaSchool, {}) },
    { project: "E-commerce Website", price: "120,000", icon: _jsx(FaShoppingCart, {}) },
    {
        project: "Booking Platform",
        price: "180,000",
        icon: _jsx(FaCalendarCheck, {}),
    },
    {
        project: "Custom Web Application",
        price: "250,000+",
        icon: _jsx(FaCode, {}),
    },
];
const Pricing = () => {
    return (_jsxs("section", { id: "pricing", className: "relative py-20 px-6 md:px-16 bg-white dark:bg-black text-black dark:text-white overflow-hidden", children: [_jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-r from-pink-500/10 via-purple-500/15 to-cyan-500/10 blur-3xl rounded-full" }), _jsxs("div", { className: "relative z-10 max-w-7xl mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 }, className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500", children: "Pricing" }), _jsx("p", { className: "text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto", children: "Value-based pricing for the Ethiopian market. Choose a package that fits your business needs." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20", children: packages.map((pkg, i) => (_jsxs(motion.div, { initial: { opacity: 0, y: 60 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay: i * 0.15 }, whileHover: {
                                scale: 1.04,
                                boxShadow: "0px 20px 50px rgba(236, 72, 153, 0.3)",
                            }, className: `relative flex flex-col p-6 rounded-2xl bg-transparent backdrop-blur-md backdrop-saturate-150 shadow-xl border ${pkg.border} transition-all duration-500`, children: [_jsx("div", { className: `w-14 h-14 rounded-xl bg-gradient-to-br ${pkg.color} ${pkg.darkColor} flex items-center justify-center text-white text-2xl mb-4 shadow-lg`, children: pkg.icon }), _jsx("h3", { className: "text-2xl font-bold mb-1", children: pkg.name }), _jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400 mb-4", children: pkg.bestFor }), _jsx("div", { className: "mb-6", children: _jsxs("span", { className: "text-xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent", children: [pkg.price, " ETB"] }) }), _jsx("ul", { className: "flex-1 space-y-2 mb-6", children: pkg.features.map((feature, j) => (_jsxs("li", { className: "flex items-start gap-2 text-sm", children: [_jsx(FaCheck, { className: "mt-1 text-pink-500 dark:text-cyan-400 shrink-0" }), _jsx("span", { className: feature.startsWith("Everything")
                                                    ? "font-semibold"
                                                    : "", children: feature })] }, j))) }), _jsx("a", { href: "#contact", className: `block text-center py-3 rounded-xl bg-gradient-to-r ${pkg.color} ${pkg.darkColor} text-white font-semibold shadow-lg hover:opacity-90 transition`, children: "Get Started" })] }, pkg.name))) }), _jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 }, className: "mb-20", children: [_jsx("h3", { className: "text-3xl font-extrabold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500", children: "Monthly Maintenance" }), _jsx("p", { className: "text-center text-gray-600 dark:text-gray-400 mb-8", children: "Keep your website running smoothly after launch." }), _jsx("div", { className: "grid md:grid-cols-3 gap-6 max-w-3xl mx-auto", children: maintenance.map((m, i) => (_jsxs(motion.div, { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: i * 0.1 }, whileHover: { scale: 1.05 }, className: "flex flex-col items-center p-6 rounded-2xl bg-transparent backdrop-blur-md backdrop-saturate-150 shadow-xl border border-white/25 dark:border-white/15 hover:border-pink-500/60 hover:dark:border-purple-500/60 transition-all duration-500", children: [_jsx(FaWrench, { className: "text-3xl text-pink-500 dark:text-cyan-400 mb-3" }), _jsx("h4", { className: "text-xl font-bold mb-1", children: m.plan }), _jsxs("p", { className: "text-lg font-semibold bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent", children: [m.price, " ETB/mo"] })] }, m.plan))) })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 }, children: [_jsx("h3", { className: "text-3xl font-extrabold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500", children: "Recommended Starting Prices" }), _jsx("p", { className: "text-center text-gray-600 dark:text-gray-400 mb-8", children: "Quick reference for common project types." }), _jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto", children: projectPrices.map((p, i) => (_jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, whileInView: { opacity: 1, scale: 1 }, viewport: { once: true }, transition: { duration: 0.5, delay: i * 0.07 }, whileHover: { scale: 1.03 }, className: "flex items-center gap-4 p-4 rounded-2xl bg-transparent backdrop-blur-md backdrop-saturate-150 border border-white/25 dark:border-white/15 shadow-md hover:border-pink-400/50 hover:dark:border-cyan-400/50 transition-all duration-300", children: [_jsx("div", { className: "text-2xl text-pink-500 dark:text-cyan-400 shrink-0", children: p.icon }), _jsx("div", { className: "flex-1", children: _jsx("h4", { className: "font-semibold text-sm", children: p.project }) }), _jsxs("span", { className: "font-bold text-sm bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent whitespace-nowrap", children: [p.price, " ETB"] })] }, p.project))) })] })] })] }));
};
export default Pricing;
