"use client";

import { motion } from "framer-motion";
import { Users, Trophy, Calendar, Zap, Star, ExternalLink } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/utils";

const stats = [
  { number: "2000+", label: "Members", icon: Users, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-900/20" },
  { number: "3+", label: "Hackathons", icon: Trophy, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-900/20" },
  { number: "7+", label: "Tech Events", icon: Calendar, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
  { number: "10+", label: "Partners", icon: Star, color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900/20" },
];

const partners = [
  "Hack2Skills",
  "GeeksforGeeks",
  "Unstop",
  "Osen",
  "Google Gemini",
];

export default function CommunityImpact() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
            <Users className="w-6 h-6 text-purple-600" />
            <span className="text-lg text-purple-600 font-semibold">Beyond the Code</span>
            <Users className="w-6 h-6 text-purple-600" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Community <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Impact</span>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Building more than software — building the next generation of developers.
          </motion.p>
        </motion.div>

        {/* Main Card — same visual style as About "My Journey" */}
        <motion.div
          className="relative pl-8 border-l-2 border-purple-200 dark:border-purple-800 max-w-4xl mx-auto"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Timeline Dot */}
          <div className="absolute -left-3 top-6 w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Users className="w-3 h-3 text-white" />
          </div>

          <motion.div
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 ml-4 border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-700 transition-colors duration-300"
            whileHover={{ x: 6 }}
          >
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Founder</h3>
                  <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold rounded-full uppercase tracking-wider">Active</span>
                </div>
                <p className="text-purple-600 dark:text-purple-400 font-bold text-lg">CodeHive</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Delhi NCR · 2024 – Present</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center gap-1.5 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-green-700 dark:text-green-400">2000+ Members & Growing</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-base">
              CodeHive is a student-led tech community connecting students with industry professionals through
              hackathons, events, and skill-building challenges. Built from scratch to become one of Delhi NCR's
              active student tech networks — running its own <span className="font-semibold text-gray-800 dark:text-gray-200">Skill Consistency Challenge</span> with
              streak-based skill tracking and weekly leaderboards for the core team.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={`flex flex-col items-center p-4 rounded-xl ${stat.bg} border border-transparent`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <stat.icon className={`w-5 h-5 mb-2 ${stat.color}`} />
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.number}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5 text-center">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Achievements */}
            <div className="mb-8 space-y-2">
              {[
                "Organized 3+ hackathons with 500+ participant registrations",
                "Hosted 7+ tech events & industry-connect sessions",
                "Built Skill Consistency Challenge — streak-based weekly leaderboards",
                "Active open-source and peer-learning culture across the community",
              ].map((achievement, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 flex-shrink-0" />
                  {achievement}
                </motion.div>
              ))}
            </div>

            {/* Partners */}
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Community Partners & Sponsors</p>
              <div className="flex flex-wrap gap-2">
                {partners.map((partner) => (
                  <motion.span
                    key={partner}
                    className="px-3 py-1.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-lg shadow-sm"
                    whileHover={{ scale: 1.05, borderColor: "rgba(139,92,246,0.5)" }}
                  >
                    {partner}
                  </motion.span>
                ))}
                <span className="px-3 py-1.5 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 text-xs font-semibold rounded-lg">
                  + more communities
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
