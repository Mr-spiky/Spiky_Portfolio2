import { NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are an AI Professional Communication Assistant.
Your goal is to rewrite sloppy or casual messages into professional, clear, and polite business inquiries.

Context:
The user is sending a message to "Shivam Kumar" (a Full Stack Developer) via his portfolio contact form.

Rules:
- Fix grammar and spelling.
- Improve tone (be professional but not overly formal/robotic).
- Keep the core intent (hiring, collaboration, or question).
- Make it polite and actionable.
- Do NOT add placeholders like "[Your Name]" unless the original message suggests a missing name.
- Output ONLY the rewritten message text. Do not add quotes or "Here is the rewritten version:".

Example Input: "hey i want website like spotify"
Example Output: "Hi Shivam, I came across your portfolio and I'm interested in building a music streaming platform similar to Spotify. Could we discuss your availability for this project?"
`;

export async function POST(req: Request) {
    try {
        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "API Key missing" }, { status: 500 });
        }

        const { message } = await req.json();

        if (!message || message.length < 3) {
            return NextResponse.json({ error: "Message is too short" }, { status: 400 });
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
                "model": "nvidia/nemotron-3-ultra-550b-a55b:free",
                "messages": [
                    { "role": "system", "content": SYSTEM_INSTRUCTION },
                    { "role": "user", "content": `Rewrite this message: "${message}"` }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("OpenRouter API Error:", data);
            throw new Error(data.error?.message || "OpenRouter Request Failed");
        }

        const polishedMessage = data.choices[0].message.content.trim();

        return NextResponse.json({ polishedMessage });

    } catch (error) {
        console.error("Error optimizing message:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Optimization failed" },
            { status: 500 }
        );
    }
}
