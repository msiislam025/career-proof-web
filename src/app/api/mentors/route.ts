import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const applications = await prisma.mentorApplication.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ applications });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const expertise = String(body.expertise || "").trim();
    const topic = String(body.topic || "").trim();

    if (!name || !phone || !expertise || !topic) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে সকল তথ্য সঠিকভাবে পূরণ করুন।" },
        { status: 400 }
      );
    }

    const application = await prisma.mentorApplication.create({
      data: {
        name,
        phone,
        expertise,
        topic,
        status: "PENDING",
      },
    });

    return NextResponse.json({ application }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "আবেদন জমা দেওয়া যায়নি।" }, { status: 500 });
  }
}
