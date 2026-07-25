import { NextResponse } from "next/server";
import { jwtVerify } from "jose";


const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET
);



async function verifyJWT(token) {

  return await jwtVerify(
    token,
    SECRET
  );

}



export async function middleware(request) {


  const token =
    request.cookies.get("mockmate_token")?.value;



  /*
    No authentication cookie
  */

  if (!token) {

    return NextResponse.redirect(
      new URL("/login", request.url)
    );

  }



  try {


    await verifyJWT(token);


    return NextResponse.next();



  } catch(error) {


    console.error(
      "Middleware JWT error:",
      error.message
    );



    const response =
      NextResponse.redirect(
        new URL("/login", request.url)
      );



    response.cookies.set(
      "mockmate_token",
      "",
      {
        httpOnly:true,
        expires:new Date(0),
        path:"/",
      }
    );


    return response;


  }


}



export const config = {

  matcher:[
    "/dashboard/:path*",
    "/interview/:path*",
  ],

};