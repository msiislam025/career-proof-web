import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const productId = Number(id);
  if (!Number.isInteger(productId)) {
    return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const data: Record<string, unknown> = {};

    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.cartName !== undefined) data.cartName = String(body.cartName).trim();
    if (body.badge !== undefined) data.badge = String(body.badge).trim();
    if (body.description !== undefined) data.description = String(body.description).trim();
    if (body.price !== undefined) data.price = Number(body.price);
    if (body.oldPrice !== undefined) data.oldPrice = Number(body.oldPrice);
    if (body.icon !== undefined) data.icon = String(body.icon);
    if (body.isPublished !== undefined) data.isPublished = Boolean(body.isPublished);

    const product = await prisma.digitalProduct.update({
      where: { id: productId },
      data,
    });

    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "প্রোডাক্ট আপডেট করা যায়নি।" }, { status: 500 });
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
  const productId = Number(id);
  if (!Number.isInteger(productId)) {
    return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
  }

  try {
    await prisma.digitalProduct.delete({ where: { id: productId } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "প্রোডাক্ট মুছতে সমস্যা হয়েছে।" }, { status: 500 });
  }
}
