import { NextResponse } from "next/server";
import { store, StoredQuote } from "@/lib/store";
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
  const quote = store.quotes.find((q) => q.id === quoteId);
  if (!quote) {
    return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const status = String(body.status || "").toUpperCase();
    if (!["NEW", "CONTACTED", "QUOTED", "CLOSED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    quote.status = status as StoredQuote["status"];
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
  const idx = store.quotes.findIndex((q) => q.id === quoteId);
  if (idx === -1) {
    return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  }

  store.quotes.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
