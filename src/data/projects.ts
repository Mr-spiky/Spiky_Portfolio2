// Types for Project data
export interface Project {
  id: number;
  slug: string; // Unique URL-friendly identifier
  title: string;
  description: string;
  longDescription?: string; // Extended detailed description
  features?: string[]; // Key features list
  challenges?: string[]; // Challenges faced and solved
  challengeSolutions?: { challenge: string; solution: string }[]; // Structured challenge/solution pairs
  tech: string[];
  image: string;
  gallery?: string[]; // Additional screenshots
  liveUrl: string;
  githubUrl: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
}

// Project Categories
export type ProjectCategory =
  | "Frontend"
  | "Fullstack"
  | "AI/ML"
  | "Web App"
  | "Landing Page"
  | "Mobile App"
  | "Desktop App";

// Project Status
export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Actively Improving"
  | "Planned"
  | "Maintenance";

// Tech Stack taxonomy for consistency
export const TechStack = {
  // Frontend
  HTML: "HTML",
  CSS: "CSS",
  JAVASCRIPT: "JavaScript",
  TYPESCRIPT: "TypeScript",
  REACT: "React",
  NEXT_JS: "Next.js",
  VUE: "Vue.js",
  ANGULAR: "Angular",

  // Styling
  TAILWIND_CSS: "Tailwind CSS",
  SASS: "Sass",
  STYLED_COMPONENTS: "Styled Components",

  // Backend
  NODE_JS: "Node.js",
  EXPRESS: "Express",
  NEST_JS: "NestJS",
  PYTHON: "Python",
  DJANGO: "Django",
  FLASK: "Flask",
  NEXT_AUTH: "Next Auth",

  // Database
  MONGODB: "MongoDB",
  POSTGRESQL: "PostgreSQL",
  MYSQL: "MySQL",
  FIREBASE: "Firebase",
  REDIS: "Redis",

  // State Management
  REDUX: "Redux",
  CONTEXT_API: "Context API",
  ZUSTAND: "Zustand",

  // Other
  MACHINE_LEARNING: "Machine Learning",
  AI_INTEGRATION: "AI Integration",
  REDIS_AI: "RedisAI",
  VITE: "Vite",
  RAZORPAY: "Razorpay"
} as const;

// Your Projects Data - Easy to maintain and update
export const projects: Project[] = [
  // -------------------------------------------------------------------------
  // ➕ PASTE NEW PROJECT BELOW THIS LINE (Uncomment to use)
  // -------------------------------------------------------------------------
  // {
  //   id: 999,
  //   slug: "new-project-slug",
  //   title: "New Project Title",
  //   description: "Short description...",
  //   longDescription: "Detailed description...",
  //   tech: [TechStack.REACT, TechStack.NEXT_JS],
  //   image: "/images/placeholder.png",
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   category: "Fullstack",
  //   status: "Completed",
  //   featured: false
  // },
  // -------------------------------------------------------------------------

  {
    id: 1,
    slug: "twitter-ui-clone",
    title: "Twitter UI Clone",
    description: "A fully responsive replica of Twitter's home UI built with modern web technologies. Features real-time interactions and mobile-first design.",
    longDescription: "This project is a pixel-perfect recreation of the Twitter (now X) user interface. It focuses on mastering complex layouts (Flexbox/Grid), responsive design patterns, and interactive elements. The application mimics the core feed experience, sidebar navigation, and trending section, ensuring a seamless experience across devices.",
    features: [
      "Responsive Sidebar & Navigation",
      "Dynamic Tweet Feed Layout",
      "Dark/Light Mode Support",
      "Tweet Composition Modal",
      "Optimized for Mobile Devices",
    ],
    challenges: [
      "Handling complex nested layouts with Tailwind CSS",
      "Ensuring perfect responsiveness across all breakpoints",
      "Implementing sticky sidebars and headers correctly",
    ],
    tech: [TechStack.REACT, TechStack.NEXT_JS, TechStack.TAILWIND_CSS, TechStack.TYPESCRIPT],
    image: "/images/twitter-clone.png",
    liveUrl: "https://mr-spiky.github.io/Twitter-clone/",
    githubUrl: "https://github.com/Mr-spiky/Twitter-clone",
    category: "Frontend",
    status: "Completed",
    featured: false
  },
  {
    id: 2,
    slug: "career-finder-ai",
    title: "CareerFinder AI",
    description: "AI-powered career recommendation platform that analyzes user skills, interests, and experience to suggest personalized career paths — reducing manual career exploration and helping users identify skill gaps faster. Built with real-time inference via Redis caching for sub-second recommendations.",
    longDescription: "CareerFinder AI is a production-grade career recommendation system that bridges the gap between job seekers and their ideal career paths. By analyzing user inputs on skills, interests, and experience level, the platform generates personalized career recommendations with identified skill gaps and learning paths. Redis caching between the Node.js API and the ML inference layer delivers sub-second response times even under concurrent load.",
    features: [
      "AI-driven personalized career path recommendations",
      "Skill gap identification with actionable learning paths",
      "Sub-second inference via Redis caching layer",
      "Interactive multi-step guided onboarding form",
      "Real-time results dashboard with career match scores",
    ],
    challengeSolutions: [
      {
        challenge: "Integrating ML models with a web app for real-time inference",
        solution: "Used Redis as a caching layer between the Node.js API and the inference service, cutting response time from ~3s to under 400ms for cached predictions."
      },
      {
        challenge: "Designing an intuitive UI for complex skill and interest input",
        solution: "Built a multi-step guided form instead of a single long form — breaking input into 3 focused steps, which significantly improved completion rate and data quality."
      },
      {
        challenge: "Preventing stale cache from returning outdated recommendations",
        solution: "Implemented a TTL-based cache invalidation strategy with user-profile hashing so cache busts only when the user's input actually changes."
      }
    ],
    tech: [TechStack.NEXT_JS, TechStack.REDIS_AI, TechStack.NODE_JS, TechStack.MACHINE_LEARNING],
    image: "/images/career-finder.png",
    liveUrl: "https://careerfinder.spiky.dev",
    githubUrl: "https://github.com/Mr-spiky/CareerFinder",
    category: "AI/ML",
    status: "Actively Improving",
    featured: false
  },
  {
    id: 3,
    slug: "spotify-ui-clone",
    title: "Spotify UI Clone",
    description: "A static Spotify landing page clone built with pure HTML and CSS, showcasing clean code and UI design skills.",
    longDescription: "A faithful reproduction of the Spotify web player interface, demonstrating mastery of fundamental web technologies. This project focuses on the intricacies of CSS Grid and Flexbox to manage complex media player layouts and responsive sidebars without relying on JavaScript frameworks.",
    features: [
      "Pixel-perfect CSS Layout",
      "Responsive Grid System",
      "Hover Effects & Micro-interactions",
      "Cross-browser Compatibility",
    ],
    challenges: [
      "Creating a fluid multi-column layout with pure CSS",
      "Structuring semantic HTML for accessibility",
      "Replicating subtle gradients and shadow effects",
    ],
    tech: [TechStack.CSS, TechStack.JAVASCRIPT, TechStack.HTML],
    image: "/images/spotify.png",
    liveUrl: "https://spotify-version.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/spotify-version",
    category: "Frontend",
    status: "Completed",
    featured: false
  },
  {
    id: 4,
    slug: "netflix-ui-clone",
    title: "Netflix UI Clone",
    description: "A static Netflix landing page clone built with pure HTML and CSS, showcasing clean code and UI design skills.",
    longDescription: "This project recreates the iconic Netflix landing page, focusing on visual hierarchy and typography. It serves as a study in modern landing page design principles, including hero sections, feature grids, and FAQ accordions.",
    features: [
      "Hero Video Background Simulation",
      "FAQ Accordion (Pure CSS/JS)",
      "Responsive Feature Cards",
      "Clean & maintainable CSS structure"
    ],
    tech: [TechStack.HTML, TechStack.CSS],
    image: "/images/netflix-ui.png",
    liveUrl: "https://netflix-ui-gamma-rust.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/Netflix-UI",
    category: "Frontend",
    status: "Completed",
    featured: false
  },
  {
    id: 5,
    slug: "nexwork-platform",
    title: "NexWork Platform",
    description: "A Employee desktop to enhance daily workflow with modern UI/UX. Features daily updates, Quick Poll, and Upcoming events and more.",
    longDescription: "NexWork is a comprehensive employee dashboard designed to streamline internal communication and productivity. It features a modern, card-based interface for tracking daily tasks, participating in company polls, and viewing upcoming events. Built with React and Firebase, it offers real-time updates and synchronization.",
    features: [
      "Real-time Dashboard Updates using Firebase",
      "Employee Polling System",
      "Event Calendar Integration",
      "Modern Dashboard UI with Glassmorphism effects",
    ],
    tech: [TechStack.REACT, TechStack.CONTEXT_API, TechStack.TAILWIND_CSS, TechStack.FIREBASE],
    image: "/images/nexwork.png",
    liveUrl: "https://nexwork-project.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/nexwork-project",
    category: "Fullstack",
    status: "Completed",
    featured: true
  },
  {
    id: 6,
    slug: "passop",
    title: "passOP",
    description: "Your Own Password Manager. A secure and user-friendly password manager to store and manage your passwords safely.",
    longDescription: "passOP is a secure, client-side password manager. It allows users to store standard site credentials locally in their browser. The focus is on security best practices, local storage encryption, and a clean, accessible user interface.",
    features: [
      "Secure Local Storage",
      "Copy-to-Clipboard Functionality",
      "Password Visibility Toggle",
      "Edit & Delete Credentials",
      "Responsive Table Layout",
    ],
    tech: [`${TechStack.REACT}+${TechStack.VITE}`, TechStack.NODE_JS, TechStack.TAILWIND_CSS],
    image: "/images/passop.png",
    liveUrl: "https://pass-op-gamma.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/passOP",
    category: "Web App",
    status: "Completed",
    featured: false
  },
  {
    id: 7,
    slug: "todo-app",
    title: "Todo App",
    description: "A simple and responsive Todo application for managing daily tasks, built with modern web technologies.",
    longDescription: "A productivity tool that helps users manage their daily tasks efficiently. This project demonstrates CRUD operations, state management in React, and persistent data storage.",
    tech: [TechStack.REACT, TechStack.NODE_JS, TechStack.TAILWIND_CSS],
    image: "/images/todo-app.png",
    liveUrl: "https://todo-app-seven-kappa-25.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/Todo-app",
    category: "Web App",
    status: "Completed",
    featured: false
  },
  {
    id: 8,
    slug: "g1tech-landing-page",
    title: "G1Tech Landing Page",
    description: "A responsive and modern landing page for G1Technology, showcasing services, case studies, and client testimonials with a clean UI/UX design.",
    longDescription: "A professional corporate landing page designed to establish brand presence. It features smooth scrolling, testimonial carousels, and a clear call-to-action strategy, optimized for conversion and performance.",
    tech: ["HTML5", TechStack.TAILWIND_CSS, TechStack.JAVASCRIPT, "UI/UX"],
    image: "/images/g1technology.png",
    liveUrl: "https://g1-tech-landingpage.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/G1Tech-landingpage",
    category: "Landing Page",
    status: "Completed",
    featured: false
  },
  {
    id: 9,
    slug: "g1technologies-studio",
    title: "G1Technologies Studio Website",
    description: "A comprehensive company website for G1Technologies featuring digital solutions, services showcase, AI-powered recommendations, awards recognition.",
    longDescription: "The official studio website for G1Technologies, serving as a hub for their digital services. This Next.js application utilizes advanced animations and server-side rendering for optimal SEO and performance. It includes a dynamic blog and portfolio section.",
    features: [
      "Next.js App Router Architecture",
      "Framer Motion Animations",
      "Dynamic Content Rendering",
      "SEO Optimized Metadata",
      "Performance Optimized Images",
    ],
    tech: [TechStack.NEXT_JS, TechStack.REACT, TechStack.TAILWIND_CSS, TechStack.TYPESCRIPT, TechStack.AI_INTEGRATION],
    image: "/images/G1_Techsite.png",
    liveUrl: "https://studio-ruby-eta.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/studio",
    category: "Fullstack",
    status: "Completed",
    featured: true
  },
  {
    id: 10,
    slug: "get-me-a-chai",
    title: "Get Me A Chai",
    description: "A modern crowdfunding platform that enables creators to receive support and donations from their fans through secure payments and a beautiful, responsive interface.",
    longDescription: "Get Me A Chai is a full-stack crowdfunding platform built for creators to receive financial support from their community. It provides personalized creator profiles, secure Razorpay-powered payments, OAuth authentication, and a dedicated dashboard to manage supporters and track earnings in real time.",
    features: [
      "Creator Profiles with custom cover images and bios",
      "Secure Razorpay payment integration",
      "OAuth authentication using GitHub and Google",
      "Creator dashboard to manage profile and supporters",
      "Real-time donation and payment tracking",
      "Responsive and mobile-friendly UI"
    ],
    tech: [
      TechStack.NEXT_JS,
      TechStack.REACT,
      TechStack.MONGODB,
      TechStack.TAILWIND_CSS,
      TechStack.RAZORPAY,
      TechStack.AI_INTEGRATION
    ],
    image: "/images/get-me-a-chai.png",
    liveUrl: "https://get-me-a-chai-puce.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/Get-Me-a-Chai",
    category: "Fullstack",
    status: "Completed",
    featured: true
  },
  {
    id: 11,
    slug: "Linkshort",
    title: "Link Shortener",
    description: "A simple and responsive Link Shortener application for managing daily tasks, built with modern web technologies.",
    longDescription: "A productivity tool that helps users manage their daily tasks efficiently. This project demonstrates CRUD operations, state management in React, and persistent data storage.",
    tech: [TechStack.REACT, TechStack.NEXT_JS],
    image: "/images/linkshort.png",
    liveUrl: "#",
    githubUrl: "#",
    category: "Fullstack",
    status: "Completed",
    featured: false
  },
  {
    id: 12,
    slug: "taptree",
    title: "Taptree",
    description: "A modern, self-hosted Linktree alternative that allows users to create custom link pages with secure authentication and a clean, mobile-first design.",
    longDescription: "Taptree is a full-stack Linktree alternative built with Next.js that enables users to create personalized link pages using unique handles. It features secure authentication, owner-only editing, production-grade security practices, and an optimized, responsive UI designed for performance and scalability.",
    features: [
      "Secure authentication with email and password",
      "Custom public link pages with unique handles",
      "Owner-only edit mode for link management",
      "Production-ready security with input validation and XSS protection",
      "Mobile-first and fully responsive UI",
      "Optimized performance using Next.js App Router"
    ],
    tech: [
      TechStack.NEXT_JS,
      TechStack.REACT,
      TechStack.MONGODB,
      TechStack.TAILWIND_CSS,
      TechStack.NEXT_AUTH,
      TechStack.AI_INTEGRATION
    ],
    image: "/images/taptree.png",
    liveUrl: "https://taptreee.vercel.app/",
    githubUrl: "https://github.com/Mr-spiky/Taptree",
    category: "Fullstack",
    status: "Completed",
    featured: true
  }

];

// Helper functions for easy data access
export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured);
};

export const getProjectsByCategory = (category: ProjectCategory): Project[] => {
  return projects.filter(project => project.category === category);
};

export const getCompletedProjects = (): Project[] => {
  return projects.filter(project => project.status === "Completed");
};

export const getProjectsByTech = (tech: string): Project[] => {
  return projects.filter(project =>
    project.tech.some(t => t.toLowerCase().includes(tech.toLowerCase()))
  );
};

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug);
};

export const getAllTechnologies = (): string[] => {
  const allTech = projects.flatMap(project => project.tech);
  return [...new Set(allTech)]; // Remove duplicates
};

export const getProjectCategories = (): ProjectCategory[] => {
  const categories = projects.map(project => project.category);
  return [...new Set(categories)]; // Remove duplicates
};

export const getProjectStats = () => {
  return {
    total: projects.length,
    completed: getCompletedProjects().length,
    featured: getFeaturedProjects().length,
    inProgress: projects.filter(p => p.status === "In Progress").length,
    uniqueTechnologies: getAllTechnologies().length,
    categories: getProjectCategories().length
  };
};

// Template for adding new projects - copy and modify this
export const PROJECT_TEMPLATE: Omit<Project, 'id'> = {
  slug: "project-slug",
  title: "Project Title",
  description: "Detailed description of the project, its features, and what makes it special.",
  longDescription: "Write a longer paragraph about the project here.",
  features: ["Feature 1", "Feature 2"],
  challenges: ["Challenge 1", "Challenge 2"],
  tech: [
    // Add relevant technologies from TechStack enum
    TechStack.REACT,
    TechStack.TYPESCRIPT,
    // Add more technologies...
  ],
  image: "/images/project-image.png", // Add image path
  liveUrl: "https://your-project-live-url.com",
  githubUrl: "https://github.com/your-username/project-repo",
  category: "Frontend", // Choose appropriate category
  status: "Completed", // Choose appropriate status
  featured: false // Set to true for featured projects
};

/*
HOW TO ADD NEW PROJECTS:

1. Copy the PROJECT_TEMPLATE above
2. Update all fields with your project information
3. Add a unique ID (increment from the last project)
4. Add the project to the projects array
5. Make sure the image exists in /public/images/
6. Use technologies from the TechStack enum for consistency

Example:
{
  id: 10, // Next available ID
  slug: "my-awesome-app",
  title: "My Awesome App",
  description: "A revolutionary app that solves real-world problems.",
  longDescription: "...",
  tech: [TechStack.REACT, TechStack.NODE_JS, TechStack.MONGODB],
  image: "/images/my-awesome-app.png",
  liveUrl: "https://my-awesome-app.com",
  githubUrl: "https://github.com/username/my-awesome-app",
  category: "Fullstack",
  status: "Completed",
  featured: true
}
*/

// For backward compatibility (remove this after updating components)
export const featuredProjects = projects;