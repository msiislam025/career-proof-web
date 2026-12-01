import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { requireAdmin } from "@/lib/auth";
import type { CourseCategory } from "@/data/careerProofData";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const courseId = Number(id);
  const course = store.courses.find((c) => c.id === courseId);
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    if (body.title !== undefined) course.title = String(body.title).trim();
    if (body.category !== undefined) {
      course.category = String(body.category) as Exclude<CourseCategory, "all">;
    }
    if (body.categoryLabel !== undefined) course.categoryLabel = String(body.categoryLabel);
    if (body.mentor !== undefined) course.mentor = String(body.mentor).trim();
    if (body.lessons !== undefined) course.lessons = String(body.lessons).trim();
    if (body.rating !== undefined) course.rating = String(body.rating);
    if (body.students !== undefined) course.students = String(body.students);
    if (body.price !== undefined) course.price = Number(body.price);
    if (body.oldPrice !== undefined) course.oldPrice = Number(body.oldPrice);
    if (body.icon !== undefined) course.icon = String(body.icon);
    if (body.gradient !== undefined) course.gradient = String(body.gradient);
    if (body.isPublished !== undefined) course.isPublished = Boolean(body.isPublished);
    if (Array.isArray(body.modules)) {
      course.modules = body.modules.map((m: unknown) => String(m).trim()).filter(Boolean);
    }

    return NextResponse.json({ course });
  } catch {
    return NextResponse.json({ error: "কোর্স আপডেট করা যায়নি।" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const courseId = Number(id);
  const idx = store.courses.findIndex((c) => c.id === courseId);
  if (idx === -1) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  store.courses.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
