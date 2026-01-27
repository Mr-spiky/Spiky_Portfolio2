# ✨ Spiky Portfolio v2

![Portfolio Preview](public/images/project-image.png)

> A production-ready, AI-enhanced Full Stack Developer portfolio built with **Next.js 15**, **React 19**, and **Google Gemini 2.0**. Designed for performance, security, and developer experience.

## 🚀 Key Features

-   **🧠 AI-Powered Insights**: Integrated **Google Gemini 2.0** (via OpenRouter) to provide real-time architectural breakdowns of every project.
-   **💬 Interactive Chat Agent**: A context-aware AI assistant ("Spiky's AI") that answers recruiter questions about my background and skills.
-   **🎨 Modern UI/UX**: Built with **Tailwind CSS**, **Framer Motion** animations, and glassmorphism design.
-   **🔒 Enterprise-Grade Security**:
    -   **API Rate Limiting**: Token-bucket algorithm protects AI endpoints from abuse.
    -   **Strict Validation**: Zod schemas used for all server-side data processing.
    -   **Security Headers**: Middleware injects CSP, X-Frame-Options, and X-Content-Type-Options.
-   **⚡ High Performance**: Dynamic sitemaps, lazy-loaded components, and optimized assets (Lighthouse score ~100).

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) + `lucide-react` icons
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **AI Model**: Google Gemini 2.0 Flash (via OpenRouter)
-   **Validation**: Zod + Server-Only
-   **Deployment**: Vercel / Google Cloud Run

## 📂 Project Structure

```bash
src/
├── app/
│   ├── api/               # Secure API routes (project-explain, chat-agent)
│   ├── projects/          # Dynamic Project Details pages
│   ├── certificates/      # Certification gallery
│   └── recruiter/         # AI-matched proposals for recruiters
├── components/            # Reusable UI components
├── data/
│   ├── projects.ts        # 🟢 SINGLE SOURCE OF TRUTH for projects
│   ├── profile.ts         # User skills & experience data
│   └── certificates.ts    # Certificate credentials
├── lib/
│   ├── rate-limit.ts      # Server-side token bucket limiter
│   └── utils.ts           # Helper functions
└── middleware.ts          # Security headers injector
```

## 🚦 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Mr-spiky/Spiky_Portfolio2.git
cd Spiky_Portfolio2
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Setup
Create a `.env.local` file in the root:
```env
# Required for AI Features
OPENROUTER_API_KEY=sk-or-your-api-key-here
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🛡️ Security Measures

This portfolio follows OWASP best practices:

| Measure | Implementation |
| :--- | :--- |
| **Input Validation** | All API inputs strictly validated with `Zod` schemas. |
| **DoS Protection** | In-memory Rate Limiting (5 req/min/IP) on AI routes. |
| **XSS Prevention** | Strict Content Security Policy (CSP) headers via Middleware. |
| **MIME Sniffing** | `X-Content-Type-Options: nosniff` header enforced. |
| **Clickjacking** | `X-Frame-Options: DENY` header enforced. |

## 🤝 Contributing

1.  Fork the repository
2.  Create your feature branch (`git checkout -b feature/amazing-feature`)
3.  Commit your changes (`git commit -m 'feat: Add amazing feature'`)
4.  Push to the branch (`git push origin feature/amazing-feature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Developed with ❤️ by Shivam Kumar**
