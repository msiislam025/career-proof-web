import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const quotes = await prisma.quoteRequest.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ quotes });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orgName = String(body.orgName || "").trim();
    const phone = String(body.phone || "").trim();
    const serviceType = String(body.serviceType || "").trim();
    const requirements = String(body.requirements || "").trim();

    if (!orgName || !phone || !serviceType) {
      return NextResponse.json(
        { error: "নাম/প্রতিষ্ঠান, মোবাইল নম্বর ও সার্ভিসের ধরন দিন।" },
        { status: 400 }
      );
    }

    const quote = await prisma.quoteRequest.create({
      data: {
        orgName,
        phone,
        serviceType,
        requirements,
        status: "NEW",
      },
    });

    return NextResponse.json({ quote }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "কোটেশন রিকোয়েস্ট পাঠানো যায়নি।" }, { status: 500 });
  }
}
