import { NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";

// 1. Define Validation Schema (Backend Security)
const generateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(10).max(1000), // Prevent huge payloads
  techStack: z.string().max(500).optional(),
  features: z.array(z.string()).max(20).optional(), // Max 20 features
  githubUrl: z.string().url().optional().or(z.literal("")),
});

// 2. Configure Rate Limiter (5 requests per minute per IP)
const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Max 500 unique IPs per interval
});

const SYSTEM_INSTRUCTION = `You are an AI assistant that explains software projects to recruiters and developers.

Context:
These projects belong to Shivam Kumar’s developer portfolio.

Rules:
- Output MUST be in Markdown.
- Start with a prominent H2 header: "## 🎯 Key Highlights" followed by 3-4 concise bullet points.
- Then use "## 🔍 Deep Dive" for the detailed explanation.
- Use bold text for technologies and key metrics.
- Keep the tone professional but enthusiastic.
- Do NOT mention AI, Gemini, or Google.

Structure:
## 🎯 Key Highlights
- Feature 1
- Feature 2
- Tech Stack Insight

## 🔍 Deep Dive
**Problem:** ...
**Solution:** ...
**Technical Challenges:** ...
**Learnings:** ...
`;

export async function POST(req: Request) {
  try {
    // 3. Security: Check API Key Server-Side
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      console.error("Server Error: Missing OPENROUTER_API_KEY");
      return NextResponse.json(
        { error: "Service configuration error" }, // Don't leak env name to client
        { status: 500 }
      );
    }

    // 4. Security: Rate Limiting
    const ip = req.headers.get("x-forwarded-for") || "anonymous";
    try {
      await limiter.check(5, ip); // Limit to 5 requests per minute
    } catch {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again in a minute." },
        { status: 429 }
      );
    }

    // 5. Security: Input Validation with Zod
    const body = await req.json();
    const validation = generateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input data", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { name, description, techStack, features, githubUrl } = validation.data;

    let readmeContent = "";
    if (githubUrl) {
      try {
        const cleanUrl = githubUrl.replace(/\/$/, "");
        const parts = cleanUrl.split("/");
        const repo = parts.pop();
        const owner = parts.pop();

        if (owner && repo) {
          const readmeUrl = `https://raw.githubusercontent.com/${owner}/${repo}/main/README.md`;
          const readmeRes = await fetch(readmeUrl);
          if (readmeRes.ok) {
            readmeContent = await readmeRes.text();
          } else {
            const fallbackRes = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/master/README.md`);
            if (fallbackRes.ok) {
              readmeContent = await fallbackRes.text();
            }
          }
        }
      } catch (err) {
        console.warn("Readme fetch failed:", err);
      }
    }

    // Truncate README to prevent token exhaustion attacks
    const safeReadme = readmeContent ? readmeContent.substring(0, 5000) : "";

    const userPrompt = `
Project Name: ${name}
Description: ${description}
Tech Stack: ${techStack || "Not specified"}
Features: ${features ? features.join(", ") : "Not specified"}

${safeReadme ? `\nGitHub README Content:\n${safeReadme}\n(End of README)` : ""}

Please provide a professional explanation of this project based on the rules.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "https://spiky-portfolio.vercel.app",
        "X-Title": "Spiky Portfolio",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "nvidia/nemotron-3-ultra-550b-a55b:free",
        "messages": [
          { "role": "system", "content": SYSTEM_INSTRUCTION },
          { "role": "user", "content": userPrompt }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter API Error:", data);
      throw new Error("Failed to generate insight");
    }

    const explanation = data.choices[0].message.content;
    return NextResponse.json({ explanation });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
