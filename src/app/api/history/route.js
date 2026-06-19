import db from "@/lib/db";

export async function POST(req) {

  try {

    const body = await req.json();

    const { user_id } = body;

    const [rows] = await db.query(
      "SELECT * FROM interviews WHERE user_id=? ORDER BY created_at DESC",
      [user_id]
    );

    return Response.json({
      success: true,
      interviews: rows
    });

  } catch (error) {

    return Response.json({
      success: false,
      error: error.message
    });

  }

}