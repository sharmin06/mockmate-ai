import { NextResponse } from "next/server";
import db from "@/lib/db";

// Get all interviews for one user
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "User ID is required",
        },
        { status: 400 }
      );
    }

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