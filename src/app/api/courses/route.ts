import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { mapPrismaCourse } from "@/lib/courseMapper";

const CATEGORY_LABELS: Record<string, string> = {
  "ai-video": "AI & Cloud Video",
  civil: "Civil & Engineering",
  career: "Career & Productivity",
};

const CATEGORY_GRADIENTS: Record<string, string> = {
  "ai-video": "from-indigo-900 via-purple-900 to-slate-900",
  civil: "from-emerald-900 via-teal-900 to-slate-900",
  career: "from-amber-900 via-slate-900 to-slate-950",
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "1";

    const rows = await prisma.course.findMany({
      where: includeAll ? undefined : { isPublished: true },
      orderBy: { id: "asc" },
    });

    return NextResponse.json({ courses: rows.map(mapPrismaCourse) });
  } catch {
    return NextResponse.json({ error: "Failed to load courses" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const category = String(body.category || "ai-video");
    const title = String(body.title || "").trim();
    const mentor = String(body.mentor || "").trim();
    const lessons = String(body.lessons || "20টি প্র্যাকটিক্যাল লেসন").trim();
    const price = Number(body.price) || 0;
    const oldPrice = Number(body.oldPrice) || price;
    const modules = Array.isArray(body.modules)
      ? body.modules.map((m: unknown) => String(m).trim()).filter(Boolean)
      : [];

    if (!title || !mentor || price <= 0) {
      return NextResponse.json(
        { error: "কোর্সের নাম, মেন্টর এবং সঠিক মূল্য প্রদান করুন।" },
        { status: 400 }
      );
    }

    const created = await prisma.course.create({
      data: {
        category,
        categoryLabel: String(body.categoryLabel || CATEGORY_LABELS[category] || "Career Course"),
        badgeColor: String(body.badgeColor || "bg-emerald-100 text-emerald-700"),
        gradient: String(body.gradient || CATEGORY_GRADIENTS[category] || "from-slate-900 to-indigo-950"),
        icon: String(body.icon || "fa-solid fa-graduation-cap"),
        title,
        mentor,
        lessons,
        rating: String(body.rating || "4.9"),
        students: String(body.students || "100+"),
        price,
        oldPrice,
        modules: JSON.stringify(modules.length > 0 ? modules : ["মডিউল ১: কোর্স পরিচিতি ও প্র্যাকটিক্যাল গাইড"]),
        isPublished: body.isPublished !== false,
      },
    });

    return NextResponse.json({ course: mapPrismaCourse(created) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "কোর্স তৈরি করতে সমস্যা হয়েছে।" }, { status: 500 });
  }
}
