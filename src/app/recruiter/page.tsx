"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Briefcase, CheckCircle, XCircle, ChevronRight, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AnalysisResult {
    matchScore: number;
    matchReason: string;
    matchingSkills: string[];
    missingSkills: string[];
    analysis: string;
    verdict: string;
}

export default function RecruiterPage() {
    const [jobDescription, setJobDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const analyzeMatch = async () => {
        if (!jobDescription.trim()) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const res = await fetch("/api/recruiter-match", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ jobDescription }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to analyze match");
            }

            setResult(data);
        } catch (err) {
            // Map raw API errors to user-friendly messages
            const rawMsg = err instanceof Error ? err.message : "";
            if (
                rawMsg.toLowerCase().includes("no endpoints") ||
                rawMsg.toLowerCase().includes("model") ||
                rawMsg.toLowerCase().includes("openrouter") ||
                rawMsg.toLowerCase().includes("api key") ||
                rawMsg.toLowerCase().includes("api_key")
            ) {
                setError("The AI service is temporarily unavailable. Please try again in a moment.");
            } else if (rawMsg.toLowerCase().includes("failed to fetch") || rawMsg.toLowerCase().includes("network")) {
                setError("Network error. Please check your connection and try again.");
            } else if (rawMsg.toLowerCase().includes("too short")) {
                setError("Please paste a more detailed job description (at least a few lines).");
            } else {
                setError("Unable to analyze the match right now. Please try again shortly.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow pt-32 pb-20 px-6">
                <div className="container mx-auto max-w-4xl">

                    {/* Header */}
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm font-semibold mb-4 border border-purple-200 dark:border-purple-800">
                            ✨ AI Hiring Assistant
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-gray-900 via-purple-700 to-gray-900 dark:from-white dark:via-purple-400 dark:to-white bg-clip-text text-transparent">
                            Am I the Right Match?
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400  max-w-2xl mx-auto">
                            Paste your <strong>Job Description</strong> below. My AI will analyze my entire portfolio against your requirements to give you an honest match score.
                        </p>
                    </div>

                    {/* Input Section */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-3xl p-1 border border-gray-200 dark:border-gray-700 shadow-xl mb-6">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 md:p-6">
                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">
                                Job Description (JD)
                            </label>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste the full JD here (e.g., 'We are looking for a Senior React Developer with Experience in Next.js...')"
                                className="w-full h-48 p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-purple-500 focus:bg-white dark:focus:bg-gray-800 transition-all resize-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-4 focus:ring-purple-500/10"
                            />

                            <div className="mt-6 flex justify-center">
                                <button
                                    onClick={analyzeMatch}
                                    disabled={loading || !jobDescription.trim()}
                                    className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-purple-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 active:translate-y-0"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" /> Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5" /> Analyze Match
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Error State */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 mb-8 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <span>{error}</span>
                        </motion.div>
                    )}

                    {/* Results Section */}
                    <AnimatePresence>
                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-8"
                            >
                                {/* Score Card */}
                                <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-2xl overflow-hidden relative">
                                    <div className={`absolute top-0 left-0 w-full h-2 ${result.matchScore >= 80 ? 'bg-green-500' :
                                        result.matchScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                        }`} />

                                    <div className="flex flex-col md:flex-row items-center gap-8">
                                        {/* Circular Score */}
                                        <div className="relative w-40 h-40 flex-shrink-0">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="80" cy="80" r="70" className="stroke-gray-200 dark:stroke-gray-700 fill-none" strokeWidth="12" />
                                                <circle
                                                    cx="80" cy="80" r="70"
                                                    className={`fill-none transition-all duration-1000 ease-out ${result.matchScore >= 80 ? 'stroke-green-500' :
                                                        result.matchScore >= 50 ? 'stroke-yellow-500' : 'stroke-red-500'
                                                        }`}
                                                    strokeWidth="12"
                                                    strokeDasharray="440"
                                                    strokeDashoffset={440 - (440 * result.matchScore) / 100}
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <span className="text-4xl font-bold">{result.matchScore}%</span>
                                                <span className="text-xs uppercase font-bold text-gray-500">Match</span>
                                            </div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <h2 className="text-3xl font-bold mb-2">{result.verdict}</h2>
                                            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{result.matchReason}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Grid Comparison */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Matching Skills */}
                                    <div className="bg-green-50 dark:bg-green-900/10 rounded-2xl p-6 border border-green-100 dark:border-green-900/30">
                                        <h3 className="flex items-center gap-2 text-xl font-bold text-green-700 dark:text-green-400 mb-6">
                                            <CheckCircle className="w-6 h-6" /> Why Hire Me
                                        </h3>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {result.matchingSkills.map((skill, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-white dark:bg-green-900/40 text-green-700 dark:text-green-300 rounded-full text-sm font-medium border border-green-200 dark:border-green-800 shadow-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                        <ul className="space-y-3">
                                            <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                                                <ChevronRight className="w-5 h-5 text-green-500 flex-shrink-0" />
                                                <span>Proven experience in core required technologies.</span>
                                            </li>
                                            <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                                                <ChevronRight className="w-5 h-5 text-green-500 flex-shrink-0" />
                                                <span>Relevant projects in portfolio demonstrate capability.</span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Missing Skills */}
                                    <div className="bg-red-50 dark:bg-red-900/10 rounded-2xl p-6 border border-red-100 dark:border-red-900/30">
                                        <h3 className="flex items-center gap-2 text-xl font-bold text-red-700 dark:text-red-400 mb-6">
                                            <XCircle className="w-6 h-6" /> Identify Gaps
                                        </h3>
                                        {result.missingSkills.length > 0 ? (
                                            <div className="flex flex-wrap gap-2 mb-6">
                                                {result.missingSkills.map((skill, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-white dark:bg-red-900/40 text-red-700 dark:text-red-300 rounded-full text-sm font-medium border border-red-200 dark:border-red-800 shadow-sm">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-600 dark:text-gray-400 italic mb-6">No major skill gaps identified!</p>
                                        )}
                                        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                                            * Note: I am a quick learner. Technologies listed as gaps are opportunities for me to upskill rapidly.
                                        </p>
                                    </div>
                                </div>

                                {/* Detailed Analysis */}
                                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                        <Briefcase className="w-5 h-5 text-purple-500" />
                                        AI Analysis
                                    </h3>
                                    <div className="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-300 max-w-none">
                                        <p>{result.analysis}</p>
                                    </div>
                                </div>

                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </main>
            <Footer />
        </div>
    );
}
