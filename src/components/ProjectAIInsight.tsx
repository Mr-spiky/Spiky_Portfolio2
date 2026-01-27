"use client";

import { useState } from "react";
import { Sparkles, Loader2, Bot, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";

interface ProjectAIInsightProps {
    project: {
        title: string;
        description: string;
        tech: string[];
        githubUrl?: string;
    };
}

export default function ProjectAIInsight({ project }: ProjectAIInsightProps) {
    const [insight, setInsight] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const generateInsight = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/project-explain", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: project.title,
                    description: project.description,
                    techStack: project.tech.join(", "),
                    githubUrl: project.githubUrl,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to generate insight");
            }

            setInsight(data.explanation);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (insight) {
            navigator.clipboard.writeText(insight);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="relative group my-8">
            {/* Gradient Border Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>

            <div className="relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-xl">
                {/* Header */}
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/50">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg shadow-purple-500/20">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                Project Insider
                                <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 rounded-full">
                                    AI Powered
                                </span>
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                Get a deep dive analysis of this project
                            </p>
                        </div>
                    </div>

                    {!insight && !loading && (
                        <button
                            onClick={generateInsight}
                            className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-sm font-semibold hover:scale-105 transition-all shadow-md"
                        >
                            <Sparkles className="w-4 h-4" />
                            Analyze
                        </button>
                    )}
                </div>

                {/* Content Area */}
                <AnimatePresence>
                    {(loading || insight || error) && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                        >
                            <div className="p-6 md:p-8">
                                {loading && (
                                    <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-purple-500 blur-xl opacity-20 animate-pulse"></div>
                                            <Loader2 className="w-10 h-10 animate-spin text-purple-600 relative z-10" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">Analyzing Architecture...</p>
                                            <p className="text-sm text-gray-500">Reading codebase & generating insights</p>
                                        </div>
                                    </div>
                                )}

                                {error && (
                                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-sm flex items-center gap-3">
                                        <span className="text-xl">⚠️</span> {error}
                                    </div>
                                )}

                                {insight && !loading && (
                                    <div className="relative">
                                        <button
                                            onClick={copyToClipboard}
                                            className="absolute top-0 right-0 p-2 text-gray-400 hover:text-purple-600 transition-colors"
                                            title="Copy to clipboard"
                                        >
                                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>

                                        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none 
                                            prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
                                            prose-h2:text-transparent prose-h2:bg-clip-text prose-h2:bg-gradient-to-r prose-h2:from-purple-600 prose-h2:to-pink-600
                                            prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-relaxed
                                            prose-li:text-gray-600 dark:prose-li:text-gray-300
                                            prose-strong:text-gray-900 dark:prose-strong:text-white"
                                        >
                                            <ReactMarkdown>{insight}</ReactMarkdown>
                                        </div>

                                        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
                                            <div className="flex items-center justify-center gap-2 text-xs text-slate-500/80 font-medium">
                                                <Sparkles className="w-3 h-3 text-purple-500" />
                                                <span>Powered by Advanced Neural Architectures • Intelligent Analysis</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
