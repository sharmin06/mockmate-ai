import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "mockmate_secret_key";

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

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

export function getUserFromRequest(req) {

  let token = null;


  // 1. Try HttpOnly cookie first
  const cookieHeader = req.headers.get("cookie");

  if (cookieHeader) {

    const cookies = Object.fromEntries(
      cookieHeader
        .split("; ")
        .map(cookie => cookie.split("="))
    );

    token = cookies.mockmate_token;
  }


  // 2. Fallback to Authorization header
  // (keep this temporarily so existing frontend doesn't break)
  if (!token) {

    const authHeader = req.headers.get("authorization");

    if (authHeader) {
      token = authHeader.split(" ")[1];
    }

  }


  if (!token) {
    return null;
  }


  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}