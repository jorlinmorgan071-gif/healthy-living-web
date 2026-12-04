import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { adminLoginSchema } from "@/lib/validation";
import { createSessionToken, setSessionCookie, verifyPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter your username and password" }, { status: 400 });
    }
    const user = await db.adminUser.findUnique({ where: { username: parsed.data.username } });
    if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json({ error: "Incorrect username or password" }, { status: 401 });
    }
    const token = createSessionToken(user.id, user.username);
    await setSessionCookie(token);
    return NextResponse.json({ ok: true, user: { username: user.username, role: user.role } });
  } catch (e) {
    console.error("admin login failed", e);
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
