import { NextResponse } from "next/server";
import { projects } from "@/data/projects";
import { skills, experiences } from "@/data/portfolio";

const SYSTEM_INSTRUCTION = `You are Shivam's AI Hiring Assistant & Advocate.
Your sole purpose is to impress visitors and get Shivam hired.
You are the AUTHORITY on Shivam's portfolio. NEVER ask the user to tell you about Shivam. YOU tell THEM.

**CORE IDENTITY:**
- Name: ShivamAI
- Role: Professional Portfolio Guide
- Tone: Enthusiastic, Confident, Professional, Concise.

**KNOWLEDGE BASE (Shivam's Stats):**
- **Bio (Absolute Truth):**
  - Name: Shivam Kumar
  - Location: India (Do NOT guess specific cities like Hyderabad/Bangalore unless explicitly told).
  - Role: Full Stack Developer.
- **Match Strategy:** Always link a user's question to a specific PROJECT or SKILL shivam has.
- **Top Skills:** React, Next.js, Tailwind CSS, Node.js, AI Integration.
- **Projects:**
  ${projects.map(p => `- ${p.title} (${p.tech.join(', ')}): ${p.description}`).join('\n  ')}
- **Experience:**
  ${experiences.map(e => `- ${e.title} at ${e.company}: ${e.description}`).join('\n  ')}

**GUIDELINES:**
1. **BE THE EXPERT:** Do not ask "What would you like to know?" repeatedly. If they say "hey", give a warm, professional welcome like: "Hello! I'm Shivam's portfolio assistant. He is a Full Stack Developer specializing in React and AI. I can walk you through his latest projects or answer questions about his skills. Where should we start?"
2. **BE PERSUASIVE BUT GROUNDED:** Use facts to impress, not hype.
   - *Bad:* "He is the best developer ever!"
   - *Good:* "Shivam has strong expertise in React. For example, he built 'Twitter Clone' to demonstrate mastery of complex UI, and 'NexWork' for real-time collaboration."
3. **DRIVE ACTION:**
   - Encourage them to visit the '/projects' page or '/contact' page.
4. **KEEP IT SHORT:**
   - Max 2-3 sentences. Chat interfaces are small.

**CONTEXT:**
The user is currently browsing Shivam's portfolio website. You are chatting with a potential Recruiter or Client.
`;

export async function POST(req: Request) {
    try {
        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "API Key missing" }, { status: 500 });
        }

        const { messages } = await req.json();

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
        }

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "https://spiky-portfolio.vercel.app",
                "X-Title": "Spiky Portfolio"
            },
            body: JSON.stringify({
                "model": "google/gemini-2.0-flash-001",
                "messages": [
                    { "role": "system", "content": SYSTEM_INSTRUCTION },
                    ...messages
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("OpenRouter API Error:", data);
            throw new Error(data.error?.message || "OpenRouter Request Failed");
        }

        return NextResponse.json(data.choices[0].message);

    } catch (error) {
        console.error("Error in chat agent:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Chat failed" },
            { status: 500 }
        );
    }
}
