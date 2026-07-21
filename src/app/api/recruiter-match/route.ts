import { NextResponse } from "next/server";
import { projects } from "@/data/projects";
import { skills, experiences } from "@/data/profile";
import { certificates } from "@/data/certificates";

const SYSTEM_INSTRUCTION = `You are an expert Senior Technical Recruiter and AI Hiring Manager.
Your job is to objectively evaluate a candidate (Shivam Kumar) against a specific Job Description (JD).

Context (Candidate Profile):
- SKILLS: A list of technical skills with proficiency levels.
- PROJECTS: A portfolio of real-world projects with tech stacks and descriptions.
- EXPERIENCE: Work history.
- CERTIFICATES: Verified credentials.

Instructions:
1. Analyze the provided Job Description (JD).
2. Compare it deeply with Shivam's Profile.
3. Determine a "Match Score" (0-100%).
4. Identify "Matching Skills" (that Shivam has AND the JD requires).
5. Identify "Missing Skills / Gaps" (that the JD requires but Shivam lacks).
6. Provide a "Why Hire?" summary (Sell the candidate based on evidence).
7. Provide a "Concerns/Gaps" summary (Be honest about what is missing).

Output Format (JSON ONLY):
{
  "matchScore": number, // 0-100
  "matchReason": "Short one-line summary of the score",
  "matchingSkills": ["Skill 1", "Skill 2"], // MAX 2-3 WORDS PER SKILL. Do not write sentences.
  "missingSkills": ["Skill A", "Skill B"], // MAX 2-3 WORDS PER SKILL. Do not write sentences.
  "analysis": "Detailed hiring recommendation...",
  "verdict": "Strong Hire / Hire / Consider / No Hire"
}

Tone: Professional, Objective, Evidence-based. 
IMPORTANT: Keep the 'skills' arrays strictly as short tags (e.g., "React", "Python", "Data Entry"), NOT sentences.
`;

export async function POST(req: Request) {
    try {
        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "API Key missing" }, { status: 500 });
        }

        const { jobDescription } = await req.json();

        if (!jobDescription || jobDescription.length < 10) {
            return NextResponse.json({ error: "Job Description is too short" }, { status: 400 });
        }

        // specific field extraction to reduce token count if needed, but for now sending full objects
        const profileContext = JSON.stringify({
            skills: skills,
            experiences: experiences,
            projects: projects.map(p => ({
                title: p.title,
                description: p.description,
                tech: p.tech,
                features: p.features
            })),
            certificates: certificates.map(c => ({ title: c.title, issuer: c.issuer, skills: c.skills }))
        });

        const userPrompt = `
      JOB DESCRIPTION:
      ${jobDescription}

      CANDIDATE PROFILE (Shivam Kumar):
      ${profileContext}

      Analyze the match and return the JSON response.
    `;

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
                    { "role": "user", "content": userPrompt }
                ],
                "response_format": { "type": "json_object" } // Force JSON output
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("OpenRouter API Error:", data);
            throw new Error(data.error?.message || "OpenRouter Request Failed");
        }

        const content = data.choices[0].message.content;
        let result;
        try {
            result = JSON.parse(content);
        } catch (e) {
            // Fallback if AI adds markdown fences
            const cleanContent = content.replace(/```json/g, "").replace(/```/g, "");
            result = JSON.parse(cleanContent);
        }

        return NextResponse.json(result);

    } catch (error) {
        console.error("Error in recruiter match:", error);
        // Return a sanitized message — never expose raw API/model errors to the client
        return NextResponse.json(
            { error: "Analysis failed. Please try again in a moment." },
            { status: 500 }
        );
    }
}
