import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaAward } from "react-icons/fa";
const certificates = [
    {
        id: 1,
        title: "Artificial intelligence Fundamentals ",
        issuer: "Udacity",
        date: "2025",
        image: "/assets/Achievments/Ai.png",
    },
    {
        id: 2,
        title: "Data analysis Fundamentals",
        issuer: "Udacity",
        date: "2024",
        image: "/assets/Achievments/data analysis.png",
    },
    {
        id: 3,
        title: "Programming Fundamentals",
        issuer: "Udacity",
        date: "2024",
        image: "/assets/Achievments/programming fundamentals.png",
    },
    {
        id: 4,
        title: " Digital Marketing Fundamentals",
        issuer: "Awaqi",
        date: "2024",
        image: "/assets/Achievments/Digital marketing.png",
    },
    {
        id: 5,
        title: "Introduction to Photoshop ",
        issuer: "Awaqi",
        date: "2024",
        image: "/assets/Achievments/Photoshop.png",
    },
    {
        id: 6,
        title: "Professional English",
        issuer: "Awaqi",
        date: "2024",
        image: "/assets/Achievments/Professional english.png",
    },
    {
        id: 7,
        title: "Wellness Hackathon",
        issuer: "Google Developer Student Clubs",
        date: "2025",
        image: "/assets/Achievments/Wellness hackathon.png",
    },
];
const Achievements = () => {
    const [selected, setSelected] = useState(null);
    return (_jsxs("section", { id: "achievements", className: "py-20 px-6 md:px-16 bg-gradient-to-b from-black-50 via-white to-gray-100 dark:from-gray-900 dark:via-black dark:to-black-800 relative", children: [_jsxs(motion.div, { initial: { opacity: 0, y: -40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl md:text-5xl font-extrabold tracking-tight text-black dark:text-cyan-400", children: "Achievements & Certifications" }), _jsx("p", { className: "text-gray-600 dark:text-gray-300 mt-4 text-lg", children: "A showcase of my proudest milestones and credentials \uD83C\uDFC6" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10", children: certificates.map((cert, index) => (_jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { delay: index * 0.2, duration: 0.6 }, whileHover: { scale: 1.05, rotate: -1 }, className: "bg-transparent backdrop-blur-md backdrop-saturate-150 border border-white/25 dark:border-white/15 shadow-xl rounded-2xl overflow-hidden transform transition duration-500 group cursor-pointer relative", onClick: () => setSelected(cert.image), children: [_jsx("img", { src: cert.image, alt: cert.title, className: "w-full h-64 object-cover group-hover:scale-110 transition duration-500" }), _jsx("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center", children: _jsxs("span", { className: "text-white font-semibold text-lg flex items-center gap-2", children: [_jsx(FaAward, { className: "text-yellow-400" }), "View Certificate"] }) }), _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-xl font-bold", children: cert.title }), _jsxs("p", { className: "text-gray-600 dark:text-gray-400 text-sm mt-2", children: [cert.issuer, " \u2022 ", cert.date] })] })] }, cert.id))) }), selected && (_jsx(motion.div, { className: "fixed inset-0 bg-black/80 flex items-center justify-center z-50", initial: { opacity: 0 }, animate: { opacity: 1 }, children: _jsxs(motion.div, { initial: { scale: 0.8 }, animate: { scale: 1 }, className: "relative max-w-4xl w-[90%] bg-transparent backdrop-blur-md backdrop-saturate-150 border border-white/25 dark:border-white/15 rounded-2xl shadow-2xl overflow-hidden", children: [_jsx("button", { onClick: () => setSelected(null), className: "absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition", children: "\u2715" }), _jsx("img", { src: selected, alt: "Certificate Preview", className: "w-full max-h-[85vh] object-contain" })] }) }))] }));
};
export default Achievements;
