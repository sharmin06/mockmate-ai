import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});



export async function POST(req) {

  try {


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





    const body = await req.json();


    const prompt =
      body.prompt?.trim();





    // Prompt validation

    if (!prompt) {

      return NextResponse.json(
        {
          success:false,
          message:"Prompt is required.",
        },
        {
          status:400,
        }
      );

    }



    if (prompt.length > 5000) {

      return NextResponse.json(
        {
          success:false,
          message:"Prompt is too long.",
        },
        {
          status:400,
        }
      );

    }





    const response =
      await ai.models.generateContent({

        model: "gemini-3.5-flash-lite",

        contents:prompt,

      });





    return NextResponse.json({

      success:true,

      reply:response.text,

    });



  } catch(error) {


    console.error(
      "Gemini API Error:",
      error
    );



    return NextResponse.json(

      {
        success:false,
        message:"AI service unavailable. Please try again.",
      },

      {
        status:500,
      }

    );


  }

}