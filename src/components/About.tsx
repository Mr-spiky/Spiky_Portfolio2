"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Download, MapPin, Calendar, Coffee, Code2, Heart, Sparkles } from "lucide-react";
import { experiences } from "@/data/profile";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/utils";
import ResumeGateModal from "@/components/ResumeGateModal";

export default function About() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleImageError = () => {
    console.log('Profile image failed to load');
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 dark:opacity-10"></div>
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 dark:opacity-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-purple-600" />
            <span className="text-lg text-purple-600 font-semibold">Get to Know Me</span>
            <Heart className="w-6 h-6 text-purple-600" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            About <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Me</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Personal Info */}
          <motion.div
            variants={fadeInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <motion.div
              className="relative w-64 h-64 mx-auto lg:mx-0"
              whileHover={{ scale: 1.05 }}
            >
              {/* Gradient Border */}
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-1 shadow-xl">
                <div className="w-full h-full rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800 relative">
                  <Image
                    src="/images/profile.jpg"
                    alt="Shivam Kumar - Full Stack Developer"
                    width={256}
                    height={256}
                    className="w-full h-full object-cover object-center transition-all duration-500 hover:scale-110 filter hover:brightness-110"
                    priority
                    quality={95}
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                    onError={handleImageError}
                  />

                  {/* Subtle overlay for better contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Floating Icons */}
              <motion.div
                className="absolute -top-4 -right-4 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-xl flex items-center justify-center backdrop-blur-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.1 }}
              >
                <Code2 className="w-6 h-6 text-purple-600" />
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-xl flex items-center justify-center backdrop-blur-sm"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.1 }}
              >
                <Coffee className="w-6 h-6 text-pink-600" />
              </motion.div>

              {/* Sparkle effect */}
              <motion.div
                className="absolute top-1/4 right-1/4 w-4 h-4"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </motion.div>
            </motion.div>

            {/* Personal Details */}
            <div className="space-y-4">
              <motion.div
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                whileHover={{ x: 10 }}
              >
                <MapPin className="w-5 h-5 text-purple-600" />
                <span>Based in India</span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                whileHover={{ x: 10 }}
              >
                <Calendar className="w-5 h-5 text-purple-600" />
                <span>Available for Freelance</span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                whileHover={{ x: 10 }}
              >
                <Coffee className="w-5 h-5 text-purple-600" />
                <span>Fueled by Coffee & Code</span>
              </motion.div>
            </div>

            {/* Download Resume Button — Gated for privacy & audit */}
            <motion.button
              onClick={() => setIsResumeModalOpen(true)}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/25 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Content */}
              <div className="relative z-10 flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Download className="w-5 h-5" />
                </motion.div>
                <span>Download Resume</span>
              </div>

              {/* Sparkle effect */}
              <motion.div
                className="absolute -top-1 -right-1 z-20"
                whileHover={{ scale: 1.2, rotate: 180 }}
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </motion.div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity -z-10"></div>
            </motion.button>
          </motion.div>

          {/* Right Side - Description & Experience */}
          <motion.div
            variants={fadeInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Description */}
            <div className="space-y-6">
              <motion.p
                className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
                variants={fadeInUp}
              >
                Hi there! I'm <span className="font-semibold text-purple-600">Shivam Kumar</span> —
                a Full Stack Developer who ships <span className="font-semibold text-gray-900 dark:text-white">AI-powered web apps</span> and builds communities.
                I've built 15+ production-ready projects, shipped AI-powered features in production,
                and founded <span className="font-semibold text-purple-600">CodeHive</span> — a student tech community running hackathons
                and industry-connect events across Delhi NCR.
              </motion.p>

              {/* Stat Strip */}
              <motion.div
                className="grid grid-cols-2 gap-3"
                variants={fadeInUp}
              >
                {[
                  { number: "15+", label: "Projects Shipped", icon: "🚀" },
                  { number: "2000+", label: "Community Members", icon: "👥" },
                  { number: "3+", label: "Hackathons Organized", icon: "🏆" },
                  { number: "2024–Now", label: "Building & Growing", icon: "📈" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700"
                    whileHover={{ scale: 1.03, borderColor: "rgba(139,92,246,0.4)" }}
                  >
                    <span className="text-xl">{stat.icon}</span>
                    <div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white leading-none">{stat.number}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* What I Do */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">What I Do</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: "🎨", title: "Frontend Development", desc: "React, Next.js, TypeScript" },
                  { icon: "⚙️", title: "Backend Development", desc: "Node.js, Express, APIs" },
                  { icon: "📱", title: "Responsive Design", desc: "Mobile-first approach" },
                  { icon: "🚀", title: "Performance Optimization", desc: "Fast, efficient applications" }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(139, 92, 246, 0.1)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Experience Timeline */}
        <motion.div
          className="mt-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              My <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Journey</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-300">Here's a glimpse of my professional experience</p>
          </motion.div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="relative pl-8 border-l-2 border-purple-200 dark:border-purple-800"
                variants={fadeInUp}
                whileHover={{ x: 10 }}
              >
                {/* Timeline Dot */}
                <div className="absolute -left-3 top-6 w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 ml-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h4>
                      <p className="text-purple-600 font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-700 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>

                  <div className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <motion.div
                        key={achIndex}
                        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: achIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                        {achievement}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Resume Gate Modal */}
      <ResumeGateModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </section>
  );
}