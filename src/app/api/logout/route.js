import { cookies } from "next/headers";
import { NextResponse } from "next/server";


export async function POST() {

  try {


    const cookieStore = await cookies();


    cookieStore.set(
      "mockmate_token",
      "",
      {
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"lax",
        path:"/",
        expires:new Date(0),
      }
    );



    return NextResponse.json(
      {
        success:true,
        message:"Logged out successfully.",
      },
      {
        status:200,
      }
    );


  } catch(error){


    console.error(
      "Logout Error:",
      error
    );


    return NextResponse.json(
      {
        success:false,
        message:"Logout failed.",
      },
      {
        status:500,
      }
    );


  }

}