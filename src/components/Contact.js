import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        setErrorMsg("");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });
            if (res.ok) {
                setStatus("success");
                setName("");
                setEmail("");
                setMessage("");
            }
            else {
                const data = await res.json();
                setErrorMsg(data.error || "Something went wrong. Please try again later.");
                setStatus("error");
            }
        }
        catch (err) {
            setErrorMsg("Network error. Please try again later.");
            setStatus("error");
        }
    };
    return (_jsxs("section", { id: "contact", className: "min-h-screen px-6 py-20 md:px-16 bg-white dark:bg-black text-black dark:text-white relative", children: [_jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: _jsx("div", { className: "absolute w-[500px] h-[500px] bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 opacity-10 blur-3xl rounded-full top-0 left-1/3 animate-pulse" }) }), _jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [_jsx("h2", { className: "text-5xl font-extrabold text-center mb-10 tracking-tight", children: _jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-cyan-400 dark:to-blue-500", children: "Get In Touch" }) }), _jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [_jsxs("div", { className: "space-y-6 text-lg", children: [_jsxs("div", { className: "flex items-center gap-4", children: [_jsx(FaEnvelope, { className: "text-2xl text-purple-600 dark:text-cyan-400" }), _jsx("span", { children: "yohannesfk123@gmail.com" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx(FaPhoneAlt, { className: "text-2xl text-purple-600 dark:text-cyan-400" }), _jsx("span", { children: "+251 942 927999" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx(FaMapMarkerAlt, { className: "text-2xl text-purple-600 dark:text-cyan-400" }), _jsx("span", { children: "Addis Ababa, Ethiopia" })] }), _jsx("p", { className: "pt-4 text-gray-700 dark:text-gray-300", children: "Have a project in mind or just want to say hello? I'm always open to discussing new opportunities, design challenges, or tech collaborations." })] }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 bg-transparent backdrop-blur-md backdrop-saturate-150 p-8 rounded-2xl border border-white/25 dark:border-white/15 shadow-xl", children: [_jsx("input", { type: "text", placeholder: "Your Name", value: name, onChange: (e) => setName(e.target.value), className: "w-full px-4 py-3 rounded-xl border border-white/25 dark:border-white/15 bg-transparent backdrop-blur-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-cyan-400", required: true, disabled: status === "sending" }), _jsx("input", { type: "email", placeholder: "Your Email", value: email, onChange: (e) => setEmail(e.target.value), className: "w-full px-4 py-3 rounded-xl border border-white/25 dark:border-white/15 bg-transparent backdrop-blur-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-cyan-400", required: true, disabled: status === "sending" }), _jsx("textarea", { rows: 5, placeholder: "Your Message", value: message, onChange: (e) => setMessage(e.target.value), className: "w-full px-4 py-3 rounded-xl border border-white/25 dark:border-white/15 bg-transparent backdrop-blur-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-cyan-400", required: true, disabled: status === "sending" }), _jsx("button", { type: "submit", disabled: status === "sending", "data-magnetic": true, className: "w-full bg-gradient-to-r from-purple-600 to-pink-500 dark:from-cyan-400 dark:to-blue-500 text-white font-bold py-3 rounded-md hover:scale-105 transition-transform disabled:opacity-50", children: status === "sending" ? "Sending..." : "Send Message" }), status === "success" && (_jsx("p", { className: "text-green-600 mt-2", children: "Message sent successfully!" })), status === "error" && (_jsx("p", { className: "text-red-600 mt-2", children: errorMsg || "Something went wrong. Please try again later." }))] })] })] })] }));
};
export default Contact;
