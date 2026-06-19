import db from "@/lib/db";

export async function POST(req) {

  try {

    const body = await req.json();

    const { user_id, role, score, feedback } = body;

    await db.query(
      "INSERT INTO interviews(user_id, role, score, feedback) VALUES(?,?,?,?)",
      [user_id, role, score, feedback]
    );

    return Response.json({
      success: true,
      message: "Interview saved successfully"
    });

  } catch (error) {

    return Response.json({
      success: false,
      error: error.message
    });

  }

}