import { NextResponse } from "next/server";
import { store } from "@/lib/store";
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
  const product = store.products.find((p) => p.id === productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    if (body.title !== undefined) product.title = String(body.title).trim();
    if (body.cartName !== undefined) product.cartName = String(body.cartName).trim();
    if (body.badge !== undefined) product.badge = String(body.badge).trim();
    if (body.description !== undefined) product.description = String(body.description).trim();
    if (body.price !== undefined) product.price = Number(body.price);
    if (body.oldPrice !== undefined) product.oldPrice = Number(body.oldPrice);
    if (body.icon !== undefined) product.icon = String(body.icon);
    if (body.isPublished !== undefined) product.isPublished = Boolean(body.isPublished);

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
  const idx = store.products.findIndex((p) => p.id === productId);
  if (idx === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  store.products.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
