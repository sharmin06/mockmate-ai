import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import db from "@/lib/db";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
  try {
    const { userId, role, difficulty, answers } = await req.json();
    

    if (!role || !difficulty || !answers) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing interview data.",
        },
        { status: 400 }
      );
    }

    // Build interview transcript
    let transcript = "";

    answers.forEach((item, index) => {
      transcript += `
Question ${index + 1}:
${item.question}

Answer:
${item.answer}

`;
    });

    // Prompt for Gemini
    const prompt = `
You are an expert technical interviewer.

Evaluate the following interview.

Role:
${role}

Difficulty:
${difficulty}

Interview:

${transcript}

Return ONLY valid JSON in exactly this format:

{
  "overallScore": 85,
  "technicalScore": 82,
  "communicationScore": 90,
  "confidenceScore": 84,
  "strengths": [
    "Strength 1",
    "Strength 2",
    "Strength 3"
  ],
  "weaknesses": [
    "Weakness 1",
    "Weakness 2",
    "Weakness 3"
  ],
  "suggestions": [
    "Suggestion 1",
    "Suggestion 2",
    "Suggestion 3"
  ],
  "verdict": "Overall interview summary."
}

Do NOT write markdown.

Do NOT use triple backticks.

Return JSON only.
`;

    const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
});

// Get Gemini's response as text
const text = response.text.trim();

// Convert JSON string into an object
const parsed = JSON.parse(text);

await db.query(
  `INSERT INTO interviews (user_id, role, score, feedback)
   VALUES (?, ?, ?, ?)`,
  [
    userId,
    role,
    parsed.overallScore,
    JSON.stringify(parsed),
  ]
);

return NextResponse.json({
  success: true,
  result: parsed,
});

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}