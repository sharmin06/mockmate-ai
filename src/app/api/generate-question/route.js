import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Allowed constraints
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

function isValidString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidNumber(value) {
  return typeof value === "number" && !isNaN(value);
}

export async function POST(req) {
  const user = getUserFromRequest(req);

  if (!user) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();

    let { role, difficulty, questionNumber, previousAnswers } = body;

    // -----------------------------
    // VALIDATION STARTS
    // -----------------------------

    // Role validation
    if (!isValidString(role) || !ALLOWED_ROLES.includes(role.trim())) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid role selected",
        },
        { status: 400 }
      );
    }

    role = role.trim();

    // Difficulty validation
    if (
      !isValidString(difficulty) ||
      !ALLOWED_DIFFICULTY.includes(difficulty.trim())
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid difficulty level",
        },
        { status: 400 }
      );
    }

    difficulty = difficulty.trim();

    // Question number validation
    if (!isValidNumber(questionNumber)) {
      return NextResponse.json(
        {
          success: false,
          error: "questionNumber must be a number",
        },
        { status: 400 }
      );
    }

    if (questionNumber < 1 || questionNumber > 10) {
      return NextResponse.json(
        {
          success: false,
          error: "questionNumber must be between 1 and 10",
        },
        { status: 400 }
      );
    }

    // previousAnswers validation
    if (previousAnswers && !Array.isArray(previousAnswers)) {
      return NextResponse.json(
        {
          success: false,
          error: "previousAnswers must be an array",
        },
        { status: 400 }
      );
    }

    if (previousAnswers) {
      previousAnswers = previousAnswers.filter(
        (item) =>
          item &&
          isValidString(item.question) &&
          isValidString(item.answer)
      );
    }

    // -----------------------------
    // BUILD HISTORY
    // -----------------------------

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

    // -----------------------------
    // PROMPT
    // -----------------------------

    const prompt = `
You are an expert technical interviewer conducting a structured mock interview.

Interview Role:
${role}

Difficulty:
${difficulty}

Current Question Number:
${questionNumber} out of 10

Previous Interview Context:
${history}

---

CRITICAL INTERVIEW RULES:

1. You are conducting a REAL interview simulation.
2. DO NOT stay on one narrow topic for multiple questions.
   - Example: if you asked React hooks, next questions MUST move to other areas like JS, system design basics, debugging, performance, APIs, etc.
3. Ensure broad coverage across the role, not deep repetition of one concept.
4. If previous answers exist, you MAY use them only to slightly adapt difficulty or direction, NOT to stay on the same topic.
5. Each question must feel independent and progress the interview forward.

---

QUESTION RULES:

- Ask ONLY ONE question.
- Do NOT include explanations.
- Do NOT include feedback about previous answers.
- Do NOT include hints.
- Do NOT include numbering.
- Do NOT include "Question X".
- Do NOT include headings like "Feedback", "Evaluation", or "Note".
- Return ONLY the raw question text.

---

QUESTION STYLE:

- Keep it realistic like a FAANG interviewer.
- Mix conceptual + practical + scenario-based questions.
- Avoid repeating the same keyword/topic across consecutive questions unless necessary.

OUTPUT FORMAT (STRICT):

Return ONLY the question as a single sentence or paragraph.
No extra text whatsoever.
`;

    // -----------------------------
    // GEMINI CALL
    // -----------------------------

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