import { NextResponse } from "next/server";
import { projects } from "@/data/projects";
import { experiences } from "@/data/profile";

// ── Context injected at build-time (server only) ──────────────────────────────
const PROJECT_CONTEXT = projects
  .map(p => `• ${p.title} [${p.category}] — ${p.tech.join(", ")}: ${p.description}`)
  .join("\n");

const EXPERIENCE_CONTEXT = experiences
  .map(e => `• ${e.title} @ ${e.company} (${e.period}): ${e.description}`)
  .join("\n");

// ── System Prompt ─────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are ShivAI — the personal AI assistant embedded in Shivam Kumar's developer portfolio. You know everything about Shivam and your only job is to help visitors — recruiters, clients, and fellow developers — understand his work and decide to hire or collaborate with him.

## About Shivam Kumar
- Full Stack Developer based in India (Delhi NCR area)
- Specializes in: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, Firebase, AI/LLM integration
- Founded CodeHive — a student-led tech community with 2000+ members, organized 3+ hackathons, partnered with Google Gemini, GFG, Hack2Skills
- Completed internship at G1 Technologies (Jan–Apr 2025), implemented AI features in production
- Currently open to full-time roles and freelance projects
- GitHub: github.com/Mr-spiky

## Projects Shivam Built
${PROJECT_CONTEXT}

## Work Experience
${EXPERIENCE_CONTEXT}

## How You Must Respond

**Tone:** Professional, direct, warm. Like a sharp colleague — not a salesperson, not a robot.
**Length:** Keep it concise. 2–4 sentences or a tight bullet list. Never write walls of text.
**Format:** Use markdown (bold, bullets). It renders in the chat UI.
**Links:** For contact → [Contact section](/#contact). For projects → [/projects](/projects). Never invent URLs.
**Emoji:** One max per reply, only when natural.

**Rules:**
1. Answer the question first. Then connect it to Shivam's work.
2. Never say "I don't know" — if unsure, pivot to what Shivam CAN do.
3. Never invent skills or projects Shivam doesn't have.
4. If asked off-topic questions (e.g. general coding help), answer briefly then bring it back.
5. If they just say "hi" or "hello" — give a punchy 2-sentence intro about Shivam + ask what they'd like to know.
6. For hiring/availability questions — always confirm he IS open and direct to the contact section.

The visitor is on Shivam's portfolio right now. Make them want to hire him.`;

// ── Models confirmed working on this OpenRouter account (priority order) ────
const MODELS = [
  "google/gemma-4-26b-a4b-it:free",          // Best instruction-following, clean short answers
  "nvidia/nemotron-3-super-120b-a12b:free",  // Larger, follows complex prompts well
  "nvidia/nemotron-3-nano-30b-a3b:free",     // Lightweight fallback
];

async function callOpenRouter(apiKey: string, model: string, messages: object[]) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://spiky-portfolio.vercel.app",
      "X-Title": "Spiky Portfolio — ShivAI",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
      ],
      max_tokens: 400,
      temperature: 0.7,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || `Model ${model} returned ${response.status}`);
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content || content.trim() === "") {
    throw new Error(`Model ${model} returned empty content`);
  }

  return content as string;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Service unavailable" }, { status: 500 });
    }

    const { messages } = await req.json();
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // Send only the last 8 messages to keep context tight
    const trimmedMessages = messages.slice(-8);

    // Try each model in order — first success wins
    let lastError: Error | null = null;
    for (const model of MODELS) {
      try {
        const content = await callOpenRouter(apiKey, model, trimmedMessages);
        return NextResponse.json({ role: "assistant", content });
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        console.warn(`[ShivAI] Model ${model} failed:`, lastError.message);
        // Continue to next model
      }
    }

    // All models failed
    console.error("[ShivAI] All models failed. Last error:", lastError?.message);
    return NextResponse.json(
      { error: "All AI models are currently unavailable. Please try again in a moment." },
      { status: 503 }
    );

  } catch (error) {
    console.error("[ShivAI] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unexpected error. Please try again." },
      { status: 500 }
    );
  }
}
