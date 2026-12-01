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
  const quoteId = Number(id);
  if (!Number.isInteger(quoteId)) {
    return NextResponse.json({ error: "Invalid quote ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const status = String(body.status || "").toUpperCase();
    if (!["NEW", "CONTACTED", "QUOTED", "CLOSED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const quote = await prisma.quoteRequest.update({
      where: { id: quoteId },
      data: { status },
    });

    return NextResponse.json({ quote });
  } catch {
    return NextResponse.json({ error: "আপডেট করা যায়নি।" }, { status: 500 });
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
  const quoteId = Number(id);
  if (!Number.isInteger(quoteId)) {
    return NextResponse.json({ error: "Invalid quote ID" }, { status: 400 });
  }

  try {
    await prisma.quoteRequest.delete({ where: { id: quoteId } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "ডিলিট করা যায়নি।" }, { status: 500 });
  }
}
