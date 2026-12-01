import { getSessionUser } from "@/lib/auth";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getSessionUser();
  const isAdmin = user?.role === "ADMIN";

  return <AdminDashboardClient initialUser={isAdmin ? user : null} />;
}
