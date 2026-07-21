"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Github, GitCommit, Star, GitPullRequest, ExternalLink } from "lucide-react";

// Disable SSR for GitHubCalendar — it uses browser-only APIs and causes hydration mismatch
const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-36 rounded-lg bg-gray-800/60 animate-pulse" />
    ),
  }
);
import { fadeInUp, staggerContainer } from "@/lib/utils";

const GITHUB_USERNAME = "Mr-spiky";

export default function GitHubHeatmap() {
  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/3 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl" />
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
            <Github className="w-6 h-6 text-purple-400" />
            <span className="text-lg text-purple-400 font-semibold">Open Source Activity</span>
            <Github className="w-6 h-6 text-purple-400" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            GitHub{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Activity
            </span>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Shipping consistently — one commit at a time.
          </motion.p>
        </motion.div>

        {/* Heatmap Card */}
        <motion.div
          className="bg-gray-900/80 border border-gray-800 rounded-2xl p-8 backdrop-blur-sm shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Profile Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center">
                <Github className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">@{GITHUB_USERNAME}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs text-green-400 font-medium">Actively committing</span>
                </div>
              </div>
            </div>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-purple-500/50 text-gray-300 hover:text-white text-sm font-medium rounded-xl transition-all duration-300"
            >
              <span>View Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Calendar Heatmap */}
          <div className="overflow-x-auto pb-2">
            <GitHubCalendar
              username={GITHUB_USERNAME}
              colorScheme="dark"
              blockSize={14}
              blockMargin={4}
              fontSize={12}
              theme={{
                dark: [
                  "#0d1117",
                  "#1a1f6e",
                  "#2d35c9",
                  "#4f5bde",
                  "#7c85f0",
                ],
              }}
              labels={{
                totalCount: "{{count}} contributions in the last year",
              }}
            />
          </div>

          {/* Stats Row */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-800"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: GitCommit, label: "Repositories", value: "30+", color: "text-purple-400" },
              { icon: Star, label: "Projects Starred", value: "50+", color: "text-yellow-400" },
              { icon: GitPullRequest, label: "Contributions", value: "Daily", color: "text-cyan-400" },
              { icon: Github, label: "Profile", value: "Public", color: "text-green-400" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-gray-600 transition-colors"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <stat.icon className={`w-5 h-5 mb-2 ${stat.color}`} />
                <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 mt-0.5 text-center">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Recruiter Context Note */}
        <motion.div
          className="mt-8 p-5 bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-purple-500/20 rounded-2xl flex items-start gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-8 h-8 rounded-full bg-purple-900/40 border border-purple-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Github className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-gray-300 text-sm leading-relaxed">
              <span className="font-semibold text-white">Commit history matters.</span>{" "}
              Every square above represents real work — side projects, client apps, open-source contributions, and portfolio experiments.
              Check out{" "}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 underline transition-colors"
              >
                github.com/{GITHUB_USERNAME}
              </a>{" "}
              to see the code behind the portfolio.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
