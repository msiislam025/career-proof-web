import { NextResponse } from "next/server";
import { store, StoredOrder } from "@/lib/store";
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
  const orderId = Number(id);
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const status = String(body.status || "").toUpperCase();
    if (!["PENDING", "COMPLETED", "CANCELLED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    order.status = status as StoredOrder["status"];
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json({ error: "অর্ডার আপডেট করা যায়নি।" }, { status: 500 });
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
  const orderId = Number(id);
  const idx = store.orders.findIndex((o) => o.id === orderId);
  if (idx === -1) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  store.orders.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
