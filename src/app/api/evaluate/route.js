import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import db from "@/lib/db";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
  try {

    const user = getUserFromRequest(req);

    if (!user) {
      return NextResponse.json(
        {
          success:false,
          error:"Unauthorized",
        },
        {
          status:401,
        }
      );
    }


    const { role, difficulty, answers } = await req.json();
    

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

    let response;

for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    break; // Success

  } catch (err) {

    // Retry only if Gemini is temporarily unavailable
    if (
      err.message.includes("503") ||
      err.message.includes("UNAVAILABLE")
    ) {

      console.log(`Gemini busy... Retry ${attempt}`);

      if (attempt < 3) {

        await new Promise(resolve =>
          setTimeout(resolve, 2000 * attempt)
        );

        continue;
      }
    }

    throw err;
  }
}

// Get Gemini's response as text
const text = response.text.trim();

// Convert JSON string into an object
const parsed = JSON.parse(text);

await db.query(
  `INSERT INTO interviews (user_id, role, score, feedback)
   VALUES (?, ?, ?, ?)`,
  [
    user.id,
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
    error:
      "Gemini AI is currently busy. Please try again in a few seconds.",
  },
  { status: 500 }
);
  }
}