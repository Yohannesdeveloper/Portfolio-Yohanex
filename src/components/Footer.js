import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FaFacebookF, FaLinkedinIn, FaGithub, FaInstagram, FaTelegramPlane, } from "react-icons/fa";
import { SiX } from "react-icons/si";
import { QRCodeCanvas } from "qrcode.react";
const Footer = () => {
    const socialLinks = [
        {
            Icon: FaFacebookF,
            url: "https://www.facebook.com/share/16HeEWft59/",
            label: "Facebook",
        },
        { Icon: SiX, url: "https://x.com/yohannes_f52782", label: "X (Twitter)" },
        {
            Icon: FaLinkedinIn,
            url: "https://www.linkedin.com/in/yohannes-fikre-420822345",
            label: "LinkedIn",
        },
        {
            Icon: FaGithub,
            url: "https://github.com/Yohannesdeveloper",
            label: "GitHub",
        },
        {
            Icon: FaInstagram,
            url: "https://www.instagram.com/yohannesfk321",
            label: "Instagram",
        },
        { Icon: FaTelegramPlane, url: "https://t.me/Yoni_dev", label: "Telegram" },
    ];
    return (_jsxs("footer", { className: "bg-gradient-to-tr from-black via-gray-900 to-black dark:from-white dark:via-gray-100 dark:to-white text-white dark:text-black rounded-t-2xl pt-16 pb-6 relative overflow-hidden", children: [_jsx("div", { className: "absolute top-0 left-1/2 w-[80%] h-[3px] bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transform -translate-x-1/2 blur-md animate-pulse" }), _jsxs("div", { className: "max-w-6xl mx-auto px-6 text-center space-y-6", children: [_jsx("h3", { className: "text-3xl font-bold tracking-wide bg-gradient-to-r from-purple-500 to-pink-500 dark:from-cyan-400 dark:to-blue-500 text-transparent bg-clip-text", children: "Let\u2019s Create Something Epic" }), _jsx("div", { className: "flex flex-wrap justify-center gap-6 text-xl", children: socialLinks.map(({ Icon, url, label }, i) => (_jsx("a", { href: url, target: "_blank", rel: "noopener noreferrer", "aria-label": label, className: "bg-white dark:bg-black text-black dark:text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-gradient-to-r from-purple-500 to-pink-500 hover:text-white dark:hover:from-cyan-400 dark:hover:to-blue-500", children: _jsx(Icon, { "aria-hidden": "true" }) }, i))) }), _jsx("div", { className: "mt-6 flex justify-center sm:absolute sm:bottom-14 sm:right-10", children: _jsx("div", { className: "bg-white dark:bg-black p-2 rounded-lg shadow-lg", children: _jsx(QRCodeCanvas, { value: "https://portfolio-yohanex.vercel.app/", size: 120, className: "w-28 h-28 sm:w-32 sm:h-32", bgColor: "#FFFFFF", fgColor: "#000000", includeMargin: true }) }) }), _jsxs("p", { className: "text-sm opacity-70 tracking-wide mt-6", children: ["\u00A9 ", new Date().getFullYear(), " Yohannes Fikre \u2014 All rights reserved."] })] }), _jsx("div", { className: "absolute -bottom-10 left-1/2 w-[60%] h-[100px] bg-gradient-to-r from-purple-600 to-pink-500 dark:from-cyan-400 dark:to-blue-500 blur-2xl opacity-20 transform -translate-x-1/2 pointer-events-none" })] }));
};
export default Footer;
