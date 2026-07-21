"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail, Code, Sparkles, Users } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/utils";
import Link from "next/link";

const TAGLINES = [
  "Full Stack Developer",
  "AI Engineer",
  "Founder, CodeHive",
];

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [taglineIndex, setTaglineIndex] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    setMousePosition({
      x: clientX - left,
      y: clientY - top,
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="min-h-screen relative w-full bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-dot-white/[0.1] pointer-events-none" />

      {/* Radial Gradient Pointer (The Spotlight) */}
      <div
        className="pointer-events-none absolute inset-0 transition duration-300 transform lg:block hidden"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`
        }}
      />

      {/* Secondary Ambient Light */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-20" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-20" />


      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center pt-20">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Greeting */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center justify-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200 font-medium">
              Hello, I'm
            </span>
          </motion.div>

          {/* Name with Gradient */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
          >
            <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
              Shivam Kumar
            </span>
          </motion.h1>

          {/* Animated Cycling Tagline */}
          <motion.div
            variants={fadeInUp}
            className="h-14 md:h-16 flex items-center justify-center mb-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={taglineIndex}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex items-center gap-3"
              >
                <motion.span
                  className="text-2xl md:text-4xl font-semibold inline-block"
                  style={{
                    background: "linear-gradient(90deg, #A78BFA, #2DD4BF, #F472B6, #A78BFA)",
                    backgroundSize: "200% 100%",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {TAGLINES[taglineIndex]}
                </motion.span>
                {taglineIndex === 2 ? (
                  <Users className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />
                ) : (
                  <Code className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Building <span className="text-purple-300 font-medium">AI-powered web apps</span> — and leading{" "}
            <span className="text-cyan-300 font-medium">CodeHive</span>, a 2000+ member student tech community across Delhi NCR.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            {/* Ask AI Button */}
            <motion.button
              onClick={() => window.dispatchEvent(new Event('open-chat'))}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105 cursor-pointer overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center gap-2 relative z-10">
                <Sparkles className="w-5 h-5 text-white" />
                <span>Ask AI</span>
              </div>
            </motion.button>

            {/* Recruiter Match Button */}
            <Link href="/recruiter">
              <motion.div
                className="group px-8 py-4 bg-slate-800/50 border border-slate-700 backdrop-blur-md rounded-full text-white font-semibold text-lg transition-all duration-300 hover:bg-slate-800 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Code className="w-5 h-5 text-purple-400" />
                <span>Hiring? Match JD</span>
              </motion.div>
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={fadeInUp}
            className="flex justify-center gap-6 mb-12"
          >
            {[
              { icon: Github, href: "https://github.com/Mr-spiky", label: "GitHub", isExternal: true },
              { icon: Linkedin, href: "https://www.linkedin.com/in/shivam-kumar-58b63b32a/", label: "LinkedIn", isExternal: true },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                className="group p-3 rounded-full bg-slate-800/50 border border-slate-700 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-slate-800 transition-all duration-300 relative overflow-hidden"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon className="w-5 h-5 relative z-10" />
                <div className="absolute inset-0 bg-purple-500/10 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300" />
              </motion.a>
            ))}

            {/* Mail icon scrolls to contact — no raw email in DOM */}
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Contact me"
              className="group p-3 rounded-full bg-slate-800/50 border border-slate-700 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-slate-800 transition-all duration-300 relative overflow-hidden"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail className="w-5 h-5 relative z-10" />
              <div className="absolute inset-0 bg-purple-500/10 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300" />
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <span className="text-gray-500 text-sm mb-4 tracking-widest uppercase text-[10px]">Scroll to explore</span>
            <motion.button
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
              className="p-2 rounded-full border border-gray-800 text-gray-500 hover:text-white hover:border-gray-600 transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}