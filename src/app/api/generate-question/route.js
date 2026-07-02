import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
  const user = getUserFromRequest(req);

if (!user) {
  return NextResponse.json(
    {
      success: false,
      error: "Unauthorized",
    },
    {
      status: 401,
    }
  );
}
  try {
    const {
      role,
      difficulty,
      questionNumber,
      previousAnswers,
    } = await req.json();

    let history = "";

    if (previousAnswers && previousAnswers.length > 0) {
      previousAnswers.forEach((item, index) => {
        history += `
Question ${index + 1}:
${item.question}

Candidate Answer:
${item.answer}

`;
      });
    }

    const prompt = `
You are an experienced technical interviewer.

Interview Role:
${role}

Difficulty:
${difficulty}

You are currently asking Question ${questionNumber} out of 10.

Previous interview conversation:

${history}

Instructions:

- Ask ONLY ONE interview question.
- Make it relevant to the selected role.
- Match the selected difficulty.
- If previous answers exist, ask a logical follow-up whenever possible.
- Do NOT answer your own question.
- Do NOT include numbering.
- Do NOT include "Question X".
- Return ONLY the question text.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      success: true,
      question: response.text.trim(),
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