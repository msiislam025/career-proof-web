import { NextResponse } from "next/server";
import { store, StoredMentorApp } from "@/lib/store";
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
  const appId = Number(id);
  const application = store.mentorApplications.find((m) => m.id === appId);
  if (!application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const status = String(body.status || "").toUpperCase();
    if (!["PENDING", "APPROVED", "REJECTED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    application.status = status as StoredMentorApp["status"];
    return NextResponse.json({ application });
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
  const appId = Number(id);
  const idx = store.mentorApplications.findIndex((m) => m.id === appId);
  if (idx === -1) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  store.mentorApplications.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
