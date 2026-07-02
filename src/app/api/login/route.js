import db from "@/lib/db";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/auth";

export async function POST(req) {
  try {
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

return Response.json({
  success: true,
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
});

  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}