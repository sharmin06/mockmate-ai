import db from "@/lib/db";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/auth";

export async function POST(req) {
  try {
     console.log("LOGIN API HIT");
    const { email, password } = await req.json();

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email.trim()]
    );

    if (rows.length === 0) {
      return Response.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const user = rows[0];

    const passwordMatch = await bcrypt.compare(
  password,
  user.password
);

if (!passwordMatch) {
  return Response.json(
    {
      success: false,
      message: "Invalid credentials",
    },
    {
      status: 401,
    }
  );
}

    const token = createToken(user);

const cookieStore = await cookies();

cookieStore.set(
  "mockmate_token",
  token,
  {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 86400,
  }
);


return Response.json({
  success: true,
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
});

console.log("COOKIE SET");
return response;

  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}