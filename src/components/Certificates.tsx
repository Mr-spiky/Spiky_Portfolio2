"use client";

import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, CheckCircle, RotateCw } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/utils";
import {
  certificates,
  getFeaturedCertificates,
  getCertificateStats,
  type Certificate
} from "@/data/certificates";
import { useState } from "react";

export default function Certificates() {
  const featuredCertificates = getFeaturedCertificates();
  const allCertificates = certificates;
  const stats = getCertificateStats();

  return (
    <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-green-500/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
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
            <Award className="w-6 h-6 text-blue-600" />
            <span className="text-lg text-blue-600 font-semibold">Professional Certifications</span>
            <Award className="w-6 h-6 text-blue-600" />
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            My <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Certifications</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            A showcase of my professional certifications and achievements.
          </motion.p>
        </motion.div>

        {/* Featured Certifications */}
        <motion.div
          className="mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center"
          >
            Featured Certifications
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
            {allCertificates.map((cert, index) => (
              <FlipCard key={cert.id} cert={cert} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">{stats.total}</div>
              <div className="text-blue-100 font-medium">Total Certifications</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{stats.verified}</div>
              <div className="text-blue-100 font-medium">Verified Credentials</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{stats.uniqueSkills}</div>
              <div className="text-blue-100 font-medium">Skills Acquired</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FlipCard({ cert, index }: { cert: Certificate; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="relative h-[450px] w-full cursor-pointer group perspective-1000"
      variants={fadeInUp}
      transition={{ delay: index * 0.1 }}
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d will-change-transform"
        transition={{ duration: 0.6, ease: "easeInOut" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front of Card - Premium Look */}
        <div className="absolute inset-0 backface-hidden">
          <div className="h-full w-full bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 relative group-hover:shadow-xl group-hover:shadow-blue-500/10 transition-shadow duration-300 flex flex-col">
            {/* Decorative Border Gradient */}
            <div className="absolute inset-0 p-[2px] rounded-2xl bg-gradient-to-br from-blue-400 via-transparent to-purple-400 opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

            {/* Image Section (Top 55%) */}
            <div className="relative h-[55%] overflow-hidden rounded-t-[14px]">
              {cert.image ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  <Award className="w-20 h-20 text-white/20" />
                </div>
              )}

              {/* Dark Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-bold text-white leading-tight line-clamp-2 drop-shadow-md mb-1">
                  {cert.title}
                </h3>
              </div>

              {/* Verified Badge - HIGH VISIBILITY */}
              {cert.verified && (
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xl z-10 border border-green-500">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
              )}
            </div>

            {/* Info Section (Bottom 45%) */}
            <div className="h-[45%] bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-b-[14px] p-5 flex flex-col relative z-0">

              {/* Issuer Info */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center flex-shrink-0 shadow-sm text-blue-600 dark:text-blue-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Issued By</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">{cert.issuer}</p>
                </div>
              </div>

              <div className="w-full h-px bg-gray-100 dark:bg-gray-700 mb-4"></div>

              {/* Skills Tags Preview */}
              <div className="flex-grow">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Key Skills</p>
                <div className="flex flex-wrap gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  {cert.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="px-2 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-[10px] font-semibold text-gray-600 dark:text-gray-300 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between mt-auto pt-2">
                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium">
                  <Calendar className="w-3 h-3" />
                  <span>{cert.date}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  <span>Details</span>
                  <RotateCw className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back of Card - Official Document Look */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="h-full w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 relative p-8 flex flex-col">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '16px 16px' }}>
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-start justify-between mb-6">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Credential ID</p>
                  <p className="text-xs font-mono font-medium text-gray-600 dark:text-gray-300">{cert.credentialId}</p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug mb-1">{cert.title}</h3>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">{cert.issuer}</p>
              </div>

              <div className="mb-6 flex-grow">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-4">
                  {cert.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex flex-wrap gap-2">
                  {cert.skills.slice(0, 5).map((skill) => (
                    <span key={skill} className="text-[10px] text-gray-500 font-medium px-2 py-1 bg-gray-50 dark:bg-gray-800 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>

                {cert.credentialUrl && cert.credentialUrl !== "#" ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex items-center justify-center gap-2 w-full py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                ) : (
                  <button
                    disabled
                    className="flex items-center justify-center gap-2 w-full py-3 bg-gray-50 dark:bg-gray-800 text-gray-400 rounded-xl font-bold border border-gray-200 dark:border-gray-700 cursor-not-allowed"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                    Verification Pending
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}