import { cookies } from "next/headers";

export async function POST() {

  const cookieStore = await cookies();

  cookieStore.delete("mockmate_token");

  return Response.json({
    success: true,
  });
}