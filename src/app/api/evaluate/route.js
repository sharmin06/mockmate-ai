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

   const prompt = `
You are a STRICT senior software engineering interviewer at a top technology company.

Your job is to evaluate candidates honestly and critically.

Never inflate scores.

Evaluate ONLY based on the actual quality of the answers provided.

Scoring Rules:

- Empty answer = 0
- "test", "abc", "idk", ".", "-", "hello", random words, or unrelated responses = 0-10
- Very short answer without explanation = 10-30
- Partially correct answer = 30-60
- Mostly correct answer with some missing details = 60-80
- Excellent, technically correct, detailed explanation = 80-100

Important Rules:

- Do NOT assume knowledge that isn't written.
- Do NOT reward confidence if the answer is incorrect.
- Penalize incorrect technical concepts.
- If multiple answers are meaningless, overall score should be below 25.
- If every answer is meaningless, every score should be below 20.
- Strengths should only mention actual demonstrated strengths.
- Weaknesses should accurately reflect missing technical knowledge.
- Suggestions must be specific and actionable.

Role:
${role}

Difficulty:
${difficulty}

Interview Transcript:

${transcript}

Return ONLY valid JSON in this exact format:

{
  "overallScore": 0,
  "technicalScore": 0,
  "communicationScore": 0,
  "confidenceScore": 0,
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

Return JSON only.
Do not use markdown.
Do not use triple backticks.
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