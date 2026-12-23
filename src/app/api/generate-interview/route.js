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


const ALLOWED_DIFFICULTY = [
  "Easy",
  "Medium",
  "Hard",
];



export async function POST(req) {

  // Authentication check

  const user = getUserFromRequest(req);


  if (!user) {

    return NextResponse.json(
      {
        success:false,
        message:"Unauthorized",
      },
      {
        status:401,
      }
    );

  }



  try {


    const body = await req.json();


    const role = body.role?.trim();
    const difficulty = body.difficulty?.trim();



    if (!role || !difficulty) {

      return NextResponse.json(
        {
          success:false,
          message:"Role and difficulty are required.",
        },
        {
          status:400,
        }
      );

    }




    if (!ALLOWED_ROLES.includes(role)) {

      return NextResponse.json(
        {
          success:false,
          message:"Invalid role selected.",
        },
        {
          status:400,
        }
      );

    }




    if (!ALLOWED_DIFFICULTY.includes(difficulty)) {

      return NextResponse.json(
        {
          success:false,
          message:"Invalid difficulty selected.",
        },
        {
          status:400,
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
- Make the interview realistic.
- Do NOT include answers.
- Do NOT number the questions.
- Return ONLY valid JSON.


Return this format:

{
 "questions":[
   {
    "id":1,
    "question":"..."
   }
 ]
}

`;





    const response = await ai.models.generateContent({

     model: "gemini-3.5-flash-lite",

      contents:prompt,

    });





    let text = response.text?.trim();



    if (!text) {

      throw new Error(
        "Empty AI response"
      );

    }




    // Remove markdown wrappers

    text = text
      .replace(/```json/g,"")
      .replace(/```/g,"")
      .trim();





    let parsed;


    try {

      parsed = JSON.parse(text);

    } catch {

      throw new Error(
        "AI returned invalid JSON"
      );

    }





    if (

      !parsed.questions ||

      !Array.isArray(parsed.questions) ||

      parsed.questions.length !== 10

    ) {

      throw new Error(
        "Invalid interview structure"
      );

    }




    const validQuestions =
      parsed.questions.every(
        (item)=>
          typeof item.id === "number" &&
          typeof item.question === "string" &&
          item.question.trim().length > 0
      );



    if (!validQuestions) {

      throw new Error(
        "Invalid question data"
      );

    }





    return NextResponse.json({

      success:true,

      questions:parsed.questions,

    });




  } catch(error) {


    console.error(
      "Generate Interview Error:",
      error
    );



    return NextResponse.json(

      {
        success:false,
        message:"Failed to generate interview.",
      },

      {
        status:500,
      }

    );

  }

}