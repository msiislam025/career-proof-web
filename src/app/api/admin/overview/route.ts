import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { mapPrismaCourse } from "@/lib/courseMapper";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [courses, products, orders, quotes, mentorApplications, users] = await Promise.all([
    prisma.course.findMany({ orderBy: { id: "asc" } }),
    prisma.digitalProduct.findMany({ orderBy: { id: "asc" } }),
    prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } }),
    prisma.quoteRequest.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.mentorApplication.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const totalRevenue = orders
    .filter((o) => o.status === "COMPLETED")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return NextResponse.json({
    stats: {
      totalRevenue,
      totalOrders: orders.length,
      completedOrders: orders.filter((o) => o.status === "COMPLETED").length,
      pendingOrders: orders.filter((o) => o.status === "PENDING").length,
      totalCourses: courses.length,
      totalProducts: products.length,
      newQuotes: quotes.filter((q) => q.status === "NEW").length,
      totalQuotes: quotes.length,
      pendingMentors: mentorApplications.filter((m) => m.status === "PENDING").length,
      totalUsers: users.length,
    },
    courses: courses.map(mapPrismaCourse),
    products,
    orders,
    quotes,
    mentorApplications,
    users,
  });
}
