import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";


export async function GET(req) {

  try {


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



    const userId = user.id;



    const [rows] = await db.query(
      `
      SELECT
        id,
        role,
        score,
        feedback,
        created_at
      FROM interviews
      WHERE user_id = ?
      ORDER BY created_at DESC
      `,
      [
        userId
      ]
    );



    return NextResponse.json(
      {
        success:true,
        interviews:rows,
      },
      {
        status:200,
      }
    );



  } catch(error) {


    console.error(
      "Fetch Interviews Error:",
      error
    );



    return NextResponse.json(
      {
        success:false,
        message:"Failed to fetch interviews.",
      },
      {
        status:500,
      }
    );

  }

}