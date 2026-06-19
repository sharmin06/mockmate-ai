import db from "@/lib/db";

export async function POST(req) {

  try {

    const body = await req.json();

    const { email, password } = body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=? AND password=?",
      [email, password]
    );

    if (rows.length === 0) {

      return Response.json({
        success: false,
        message: "Invalid credentials"
      });

    }

    return Response.json({
      success: true,
      user: rows[0]
    });

  } catch (error) {

    return Response.json({
      success: false,
      error: error.message
    });

  }

}