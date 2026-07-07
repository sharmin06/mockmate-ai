import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();

  cookieStore.set(
    "test_cookie",
    "hello",
    {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 3600,
    }
  );

  return Response.json({
    success: true,
  });
}