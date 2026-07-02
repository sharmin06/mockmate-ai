import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";

// Get all interviews for one user
export async function GET(req) {
  try {
    const user = getUserFromRequest(req);

if (!user) {
  return NextResponse.json(
    {
      success: false,
      error: "Unauthorized",
    },
    {
      status: 401,
    }
  );
}

const userId = user.id;

    const [rows] = await db.query(
      `
      SELECT *
      FROM interviews
      WHERE user_id = ?
      ORDER BY created_at DESC
      `,
      [userId]
    );

    return NextResponse.json({
      success: true,
      interviews: rows,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}