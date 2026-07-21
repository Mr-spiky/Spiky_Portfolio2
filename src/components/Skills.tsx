"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/profile";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/utils";
import { Sparkles, TrendingUp, Star, Zap, Circle } from "lucide-react";

type Tier = "Advanced" | "Proficient" | "Familiar";

const TIER_CONFIG: Record<Tier, {
  label: string;
  icon: React.ElementType;
  className: string;
  dotColor: string;
}> = {
  Advanced: {
    label: "Advanced",
    icon: Star,
    className: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700",
    dotColor: "bg-purple-500",
  },
  Proficient: {
    label: "Proficient",
    icon: Zap,
    className: "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700",
    dotColor: "bg-blue-500",
  },
  Familiar: {
    label: "Familiar",
    icon: Circle,
    className: "bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-600",
    dotColor: "bg-gray-400",
  },
};

function TierBadge({ tier }: { tier: string }) {
  const config = TIER_CONFIG[tier as Tier] ?? TIER_CONFIG.Familiar;
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide ${config.className}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 dark:opacity-10"></div>
        <div className="absolute bottom-1/4 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 dark:opacity-10"></div>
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
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <span className="text-lg text-purple-600 font-semibold">Technical Expertise</span>
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            My <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Skills</span>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Technologies I work with, grouped by proficiency tier.
          </motion.p>

          {/* Tier Legend */}
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 mt-6 flex-wrap">
            {(Object.entries(TIER_CONFIG) as [Tier, typeof TIER_CONFIG[Tier]][]).map(([tier, config]) => (
              <div key={tier} className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${config.dotColor}`} />
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{config.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {skills.map((skillCategory, categoryIndex) => (
            <motion.div
              key={skillCategory.category}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              variants={categoryIndex % 2 === 0 ? fadeInLeft : fadeInRight}
              whileHover={{ y: -5 }}
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {skillCategory.category}
                </h3>
                <div className="w-12 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
              </div>

              <div className="space-y-3">
                {skillCategory.technologies.map((tech, techIndex) => (
                  <motion.div
                    key={tech.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-colors duration-200 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: techIndex * 0.07 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{tech.icon}</span>
                      <span className="font-semibold text-gray-900 dark:text-white text-sm">
                        {tech.name}
                      </span>
                    </div>
                    <TierBadge tier={tech.tier} />
                  </motion.div>
                ))}
              </div>

              {/* Category Icon/Decoration */}
              <motion.div
                className="flex justify-center mt-8"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-purple-600" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {[
            { number: "15+", label: "Projects Completed", icon: "🚀" },
            { number: "3+", label: "Years Experience", icon: "⏱️" },
            { number: "10+", label: "Technologies", icon: "💻" },
            { number: "100%", label: "Client Satisfaction", icon: "⭐" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <motion.div
                className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}