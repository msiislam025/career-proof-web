import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("all") === "1";
  const products = includeAll
    ? store.products
    : store.products.filter((p) => p.isPublished);
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const cartName = String(body.cartName || title).trim();
    const badge = String(body.badge || "Digital Toolkit").trim();
    const description = String(body.description || "").trim();
    const price = Number(body.price) || 0;
    const oldPrice = Number(body.oldPrice) || price;

    if (!title || !description || price <= 0) {
      return NextResponse.json(
        { error: "প্রোডাক্টের নাম, বিবরণ এবং সঠিক মূল্য প্রদান করুন।" },
        { status: 400 }
      );
    }

    const product = {
      id: store.nextIds.product++,
      title,
      cartName,
      badge,
      badgeClasses: String(body.badgeClasses || "bg-emerald-50 text-emerald-700 border-emerald-200"),
      icon: String(body.icon || "fa-solid fa-file-arrow-down"),
      iconWrapperClasses: String(body.iconWrapperClasses || "bg-emerald-100 text-emerald-700"),
      description,
      oldPrice,
      price,
      isPublished: body.isPublished !== false,
      createdAt: new Date().toISOString(),
    };

    store.products.push(product);
    return NextResponse.json({ product }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "প্রোডাক্ট যোগ করতে সমস্যা হয়েছে।" }, { status: 500 });
  }
}
