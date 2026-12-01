import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAdmin } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: user.role === "ADMIN" ? undefined : { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    const body = await request.json();

    const customerName = String(body.customerName || user?.name || "").trim();
    const customerPhone = String(body.customerPhone || user?.phone || "").trim();
    const customerEmail = String(body.customerEmail || user?.email || "").trim() || null;
    const paymentMethod = String(body.paymentMethod || "bKash").trim();
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !customerPhone) {
      return NextResponse.json(
        { error: "চেকআউট করতে আপনার নাম ও মোবাইল নম্বর দিন।" },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "আপনার কার্ট খালি।" },
        { status: 400 }
      );
    }

    const items = rawItems.map((it: { name: string; type: string; price: number }) => ({
      itemName: String(it.name),
      itemType: String(it.type || "Course"),
      price: Number(it.price) || 0,
    }));

    const totalAmount = items.reduce((sum: number, it: { price: number }) => sum + it.price, 0);
    const orderNumber = `CP-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-3)}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user?.id ?? null,
        customerName,
        customerPhone,
        customerEmail,
        paymentMethod,
        totalAmount,
        status: "COMPLETED",
        items: {
          create: items,
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "অর্ডার সম্পন্ন করতে সমস্যা হয়েছে।" }, { status: 500 });
  }
}

export async function DELETE() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ error: "Specify order ID" }, { status: 400 });
}
