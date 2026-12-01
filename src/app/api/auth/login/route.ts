import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { store } from "@/lib/store";
import { SESSION_COOKIE_NAME, signSessionToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = String(body.identifier || "").trim();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "ইমেইল/মোবাইল এবং পাসওয়ার্ড দিন।" },
        { status: 400 }
      );
    }

    const normalizedEmail = identifier.toLowerCase();
    const user = store.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail || u.phone === identifier
    );

    if (!user) {
      return NextResponse.json(
        { error: "অ্যাকাউন্ট পাওয়া যায়নি বা পাসওয়ার্ড ভুল।" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "অ্যাকাউন্ট পাওয়া যায়নি বা পাসওয়ার্ড ভুল।" },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "লগইন করতে সমস্যা হয়েছে।" }, { status: 500 });
  }
}
