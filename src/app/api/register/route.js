import db from "@/lib/db";

export async function GET() {
  return Response.json({
    message: "Register API works!"
  });
}

export async function POST(req) {
  try {

    const body = await req.json();

    console.log(body);

    const { name, email, password } = body;

    const [result] = await db.query(
      "INSERT INTO users(name,email,password) VALUES(?,?,?)",
      [name, email, password]
    );

    return Response.json({
      success: true,
      message: "User registered successfully"
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      success: false,
      error: error.message
    });

  }
}