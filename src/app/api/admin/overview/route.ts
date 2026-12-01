import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = [...store.orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const quotes = [...store.quotes].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const mentorApplications = [...store.mentorApplications].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const users = store.users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    createdAt: u.createdAt,
    _count: {
      orders: store.orders.filter((o) => o.userId === u.id).length,
    },
  }));

  const totalRevenue = orders
    .filter((o) => o.status === "COMPLETED")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return NextResponse.json({
    stats: {
      totalRevenue,
      totalOrders: orders.length,
      completedOrders: orders.filter((o) => o.status === "COMPLETED").length,
      pendingOrders: orders.filter((o) => o.status === "PENDING").length,
      totalCourses: store.courses.length,
      totalProducts: store.products.length,
      newQuotes: quotes.filter((q) => q.status === "NEW").length,
      totalQuotes: quotes.length,
      pendingMentors: mentorApplications.filter((m) => m.status === "PENDING").length,
      totalUsers: users.length,
    },
    courses: store.courses,
    products: store.products,
    orders,
    quotes,
    mentorApplications,
    users,
  });
}
