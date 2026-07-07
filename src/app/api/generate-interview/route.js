import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const ALLOWED_ROLES = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Java Developer",
  "Python Developer",
  "Data Analyst",
  "AI/ML Engineer",
  "JavaScript Developer",
  "DevOps Engineer",
  "Node.js Developer",
  "React Developer",
  "Cloud Engineer",
  "Mobile App Developer",
  "Database Administrator",
  "Cybersecurity Specialist",
  "UI/UX Designer",
];

const ALLOWED_DIFFICULTY = ["Easy", "Medium", "Hard"];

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
    const { role, difficulty } = await req.json();

    if (!ALLOWED_ROLES.includes(role)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid role.",
        },
        {
          status: 400,
        }
      );
    }

    if (!ALLOWED_DIFFICULTY.includes(difficulty)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid difficulty.",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are a senior technical interviewer at a top software company.

Generate a complete mock interview consisting of EXACTLY 10 questions.

Role:
${role}

Difficulty:
${difficulty}

INTERVIEW STRUCTURE

Question 1
- Warm-up
- Basic concepts

Question 2-3
- Core fundamentals

Question 4-6
- Practical implementation
- Coding concepts
- APIs
- Debugging

Question 7-8
- Optimization
- Best practices
- Performance

Question 9
- Scenario-based problem solving

Question 10
- Advanced discussion or system thinking

IMPORTANT RULES

- Cover different topics.
- Do NOT repeat concepts.
- Do NOT ask follow-up questions.
- Each question should be independent.
- Mix conceptual, practical and scenario-based questions.
- Make the interview feel like a real company interview.
- Do NOT include answers.
- Do NOT number the questions.
- Return ONLY valid JSON.

Return this format exactly:

{
  "questions": [
    {
      "id": 1,
      "question": "..."
    },
    {
      "id": 2,
      "question": "..."
    },
    {
      "id": 3,
      "question": "..."
    },
    {
      "id": 4,
      "question": "..."
    },
    {
      "id": 5,
      "question": "..."
    },
    {
      "id": 6,
      "question": "..."
    },
    {
      "id": 7,
      "question": "..."
    },
    {
      "id": 8,
      "question": "..."
    },
    {
      "id": 9,
      "question": "..."
    },
    {
      "id": 10,
      "question": "..."
    }
  ]
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text.trim();

    // Remove markdown code fences if present
    text = text.replace(/```json/g, "");
    text = text.replace(/```/g, "").trim();

    const parsed = JSON.parse(text);

    if (
      !parsed.questions ||
      !Array.isArray(parsed.questions) ||
      parsed.questions.length !== 10
    ) {
      throw new Error("Invalid interview generated.");
    }

    return NextResponse.json({
      success: true,
      questions: parsed.questions,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate interview.",
      },
      {
        status: 500,
      }
    );
  }
}