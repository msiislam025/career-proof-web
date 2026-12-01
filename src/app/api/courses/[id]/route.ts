import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { mapPrismaCourse } from "@/lib/courseMapper";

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
  if (!Number.isInteger(courseId)) {
    return NextResponse.json({ error: "Invalid course ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const data: Record<string, unknown> = {};

    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.category !== undefined) data.category = String(body.category);
    if (body.categoryLabel !== undefined) data.categoryLabel = String(body.categoryLabel);
    if (body.mentor !== undefined) data.mentor = String(body.mentor).trim();
    if (body.lessons !== undefined) data.lessons = String(body.lessons).trim();
    if (body.rating !== undefined) data.rating = String(body.rating);
    if (body.students !== undefined) data.students = String(body.students);
    if (body.price !== undefined) data.price = Number(body.price);
    if (body.oldPrice !== undefined) data.oldPrice = Number(body.oldPrice);
    if (body.icon !== undefined) data.icon = String(body.icon);
    if (body.gradient !== undefined) data.gradient = String(body.gradient);
    if (body.isPublished !== undefined) data.isPublished = Boolean(body.isPublished);
    if (Array.isArray(body.modules)) {
      data.modules = JSON.stringify(
        body.modules.map((m: unknown) => String(m).trim()).filter(Boolean)
      );
    }

    const updated = await prisma.course.update({
      where: { id: courseId },
      data,
    });

    return NextResponse.json({ course: mapPrismaCourse(updated) });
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
  if (!Number.isInteger(courseId)) {
    return NextResponse.json({ error: "Invalid course ID" }, { status: 400 });
  }

  try {
    await prisma.course.delete({ where: { id: courseId } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "কোর্স মুছতে সমস্যা হয়েছে।" }, { status: 500 });
  }
}
