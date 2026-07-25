import jwt from "jsonwebtoken";


const SECRET = process.env.JWT_SECRET;


if (!SECRET) {
  throw new Error(
    "JWT_SECRET is not configured."
  );
}



/*
  Create JWT token
*/

export function createToken(user) {

  return jwt.sign(

    {
      id: user.id,
      email: user.email,
      name: user.name,
    },

    SECRET,

    {
      expiresIn: "7d",
    }

  );

}





/*
  Verify JWT token
*/

export function verifyToken(token) {

  return jwt.verify(
    token,
    SECRET
  );

}





/*
  Extract user from request
*/

export function getUserFromRequest(req) {


  let token = null;



  /*
    1. Read HttpOnly cookie
  */

  const cookieHeader =
    req.headers.get("cookie");



  if (cookieHeader) {


    const cookies =
      cookieHeader
        .split(";")
        .reduce(
          (acc, cookie)=>{

            const [key,...value] =
              cookie.trim().split("=");


            acc[key] =
              decodeURIComponent(
                value.join("=")
              );


            return acc;

          },
          {}
        );


    token =
      cookies.mockmate_token;

  }





  /*
    2. Fallback Authorization header
  */

  if (!token) {


    const authHeader =
      req.headers.get("authorization");



    if (
      authHeader &&
      authHeader.startsWith("Bearer ")
    ) {

      token =
        authHeader.substring(7);

    }

  }





  if (!token) {

    return null;

  }





  try {


    return verifyToken(token);



  } catch(error) {


    console.error(
      "JWT verification failed:",
      error.message
    );


    return null;


  }


}