import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Calendar, Layers, Code as CodeIcon } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectAIInsight from "@/components/ProjectAIInsight";

// Generate static params for all projects to enable static export if needed
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const project = getProjectBySlug(resolvedParams.slug);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | Spiky Portfolio`,
        description: project.description,
        openGraph: {
            title: `${project.title} - Project Case Study`,
            description: project.longDescription || project.description,
            type: "article",
            url: `https://spiky-portfolio.vercel.app/projects/${project.slug}`,
            images: [
                {
                    url: project.image,
                    width: 1200,
                    height: 630,
                    alt: project.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: project.title,
            description: project.description,
            images: [project.image],
        },
    };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const project = getProjectBySlug(resolvedParams.slug);

    if (!project) {
        notFound();
    }

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        "name": project.title,
        "description": project.description,
        "programmingLanguage": project.tech,
        "author": {
            "@type": "Person",
            "name": "Shivam Kumar"
        },
        "codeRepository": project.githubUrl,
        "dateCreated": "2024" // You might want this to be dynamic if you have a date field
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Navbar />

            <main className="pt-24 pb-20">
                <article className="container mx-auto px-6 max-w-5xl">
                    {/* Back Link */}
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 mb-8 transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Projects
                    </Link>

                    {/* Header Section */}
                    <header className="mb-12">
                        <div className="flex flex-wrap gap-4 items-center mb-6 text-sm">
                            <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-medium">
                                {project.category}
                            </span>
                        <span className={`px-3 py-1 rounded-full font-medium ${
                            project.status === 'Completed'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                                : project.status === 'Actively Improving'
                                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                    : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                        }`}>
                            {project.status}
                        </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-purple-800 to-gray-900 dark:from-white dark:via-purple-400 dark:to-white bg-clip-text text-transparent pb-2">
                            {project.title}
                        </h1>

                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
                            >
                                <ExternalLink className="w-5 h-5" /> Visit Live Site
                            </a>
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-medium border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
                            >
                                <Github className="w-5 h-5" /> View Source
                            </a>
                        </div>
                    </header>

                    {/* Main Image */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl mb-16 group border border-gray-200 dark:border-gray-800 ring-1 ring-gray-900/5 dark:ring-white/10">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>

                    {/* Content Layout */}

                    {/* Top Row: Overview & Tech Stack */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
                        {/* Overview (Left) */}
                        <div className="lg:col-span-2">
                            <section>
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <Layers className="w-6 h-6 text-purple-500" />
                                    Overview
                                </h2>
                                <div className="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-300">
                                    <p>{project.longDescription || project.description}</p>
                                </div>
                            </section>
                        </div>

                        {/* Tech Stack (Right/Sidebar) */}
                        <div>
                            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-bold mb-4">Technologies Used</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1.5 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Middle: AI Insight (Full Width) */}
                    <ProjectAIInsight project={project} />

                    {/* Bottom: Features & Challenges */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
                        {project.features && (
                            <section>
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <CodeIcon className="w-6 h-6 text-pink-500" />
                                    Key Features
                                </h2>
                                <ul className="space-y-3">
                                    {project.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800">
                                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 flex items-center justify-center text-sm font-bold">
                                                {idx + 1}
                                            </span>
                                            <span className="text-gray-700 dark:text-gray-200">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* Challenges & Solutions — structured pairs or fallback list */}
                        {(project.challengeSolutions || project.challenges) && (
                            <section>
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <CodeIcon className="w-6 h-6 text-purple-500" />
                                    Challenges &amp; Solutions
                                </h2>
                                <div className="space-y-5">
                                    {project.challengeSolutions
                                        ? project.challengeSolutions.map((cs, idx) => (
                                            <div key={idx} className="rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                                                {/* Challenge */}
                                                <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/10 border-b border-gray-200 dark:border-gray-700">
                                                    <span className="flex-shrink-0 px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[11px] font-bold rounded uppercase tracking-wider mt-0.5">
                                                        Challenge
                                                    </span>
                                                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{cs.challenge}</p>
                                                </div>
                                                {/* Solution */}
                                                <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/10">
                                                    <span className="flex-shrink-0 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[11px] font-bold rounded uppercase tracking-wider mt-0.5">
                                                        Solution
                                                    </span>
                                                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{cs.solution}</p>
                                                </div>
                                            </div>
                                        ))
                                        : project.challenges!.map((challenge, idx) => (
                                            <div key={idx} className="p-5 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/10 rounded-r-xl">
                                                <p className="text-gray-700 dark:text-gray-300">{challenge}</p>
                                            </div>
                                        ))
                                    }
                                </div>
                            </section>
                        )}
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
