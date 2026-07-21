"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github, Sparkles } from "lucide-react";
import Link from "next/link";
import { getFeaturedProjects, type Project } from "@/data/projects";
import { fadeInUp, staggerContainer } from "@/lib/utils";

export default function FeaturedProjects() {
    // Sort by id descending (newest first) to match Projects page order, then take top 3
    const featuredProjects = getFeaturedProjects()
        .sort((a, b) => b.id - a.id)
        .slice(0, 3);

    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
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
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Selected Works</span>
                    </motion.div>

                    <motion.h2
                        variants={fadeInUp}
                        className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6"
                    >
                        Featured <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Projects</span>
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
                    >
                        A glimpse into my latest work. Each project represents a unique challenge and solution.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    {featuredProjects.map((project, index) => (
                        <FeaturedProjectCard key={project.id} project={project} index={index} />
                    ))}
                </motion.div>

                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <Link href="/projects">
                        <motion.button
                            className="group inline-flex items-center gap-2 px-8 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-gray-900 dark:text-white font-medium hover:border-purple-500 hover:text-purple-500 transition-all duration-300 shadow-sm hover:shadow-md"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>View All Projects</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            variants={fadeInUp}
            className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:border-purple-500/30 transition-all duration-300 h-full flex flex-col"
        >
            <Link href={`/projects/${project.slug}`} className="block overflow-hidden relative aspect-video">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end p-6">
                    <span className="text-white font-medium text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Case Study <ArrowRight className="w-4 h-4" />
                    </span>
                </div>
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-900 dark:text-white z-20 shadow-sm">
                    {project.category}
                </div>
            </Link>

            <div className="p-6 flex flex-col flex-grow">
                <Link href={`/projects/${project.slug}`} className="group-hover:text-purple-600 transition-colors">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                </Link>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {project.description}
                </p>

                <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.slice(0, 3).map((tech) => (
                            <span
                                key={tech}
                                className="px-2 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs rounded-md"
                            >
                                {tech}
                            </span>
                        ))}
                        {project.tech.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 text-xs rounded-md">
                                +{project.tech.length - 3}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1 transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1 transition-colors"
                        >
                            <Github className="w-4 h-4" /> Source
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
