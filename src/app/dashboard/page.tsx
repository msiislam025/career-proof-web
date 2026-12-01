import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
  const user = await getSessionUser();

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center border border-slate-200 shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-brand-navy text-emerald-400 flex items-center justify-center text-xl mx-auto mb-3">
            <i className="fa-solid fa-lock" />
          </div>
          <h1 className="text-xl font-bold text-brand-navy">স্টুডেন্ট ড্যাশবোর্ড</h1>
          <p className="text-sm text-slate-600 mt-2 mb-5">
            আপনার এনরোল করা কোর্স ও ডিজিটাল প্রোডাক্ট দেখতে অনুগ্রহ করে লগইন করুন।
          </p>
          <Link
            href="/"
            className="inline-block px-5 py-2.5 rounded-xl bg-brand-navy text-white text-sm font-bold hover:bg-emerald-600 transition-colors"
          >
            হোম পেজে ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  const orders = store.orders
    .filter((o) => o.userId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const purchasedItems = orders
    .filter((o) => o.status === "COMPLETED")
    .flatMap((o) =>
      o.items.map((it) => ({
        ...it,
        orderNumber: o.orderNumber,
        date: o.createdAt,
      }))
    );

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-brand-navy text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-lg en-font">
            Career<span className="text-emerald-400">Proof</span>{" "}
            <span className="text-xs text-slate-300 font-normal ml-1">Student Portal</span>
          </Link>
          <div className="flex items-center gap-3">
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-xs font-bold en-font"
              >
                Admin Panel
              </Link>
            )}
            <Link
              href="/"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
            >
              &larr; Storefront
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase en-font">
              Welcome Back
            </span>
            <h1 className="text-2xl font-bold text-brand-navy">{user.name}</h1>
            <p className="text-xs text-slate-500 en-font mt-0.5">
              {user.email} {user.phone ? `• ${user.phone}` : ""}
            </p>
          </div>
          <div className="flex gap-3">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-center">
              <div className="text-xl font-extrabold text-emerald-700 en-font">
                {purchasedItems.length}
              </div>
              <div className="text-[11px] font-semibold text-emerald-800">Active Access</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-center">
              <div className="text-xl font-extrabold text-brand-navy en-font">{orders.length}</div>
              <div className="text-[11px] font-semibold text-slate-600">Total Orders</div>
            </div>
          </div>
        </div>

        <section className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-lg font-bold text-brand-navy mb-4">
            আমার কোর্স ও ডিজিটাল অ্যাসেটসমূহ
          </h2>
          {purchasedItems.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              এখনও কোনো কোর্স বা ডিজিটাল প্রোডাক্ট কেনা হয়নি।{" "}
              <Link href="/#courses" className="text-emerald-600 font-bold hover:underline">
                কোর্স দেখুন &rarr;
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {purchasedItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 en-font">
                      {item.itemType}
                    </span>
                    <div className="font-bold text-brand-navy text-sm mt-1">{item.itemName}</div>
                    <div className="text-[11px] text-slate-500 en-font mt-0.5">
                      Order: {item.orderNumber}
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                    <i className="fa-solid fa-circle-play mr-1" /> Unlocked
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-lg font-bold text-brand-navy mb-4">অর্ডার হিস্ট্রি</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                <tr>
                  <th className="p-3">Order #</th>
                  <th className="p-3">Items</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="p-3 font-bold en-font">{o.orderNumber}</td>
                    <td className="p-3">{o.items.map((i) => i.itemName).join(", ")}</td>
                    <td className="p-3 en-font">{o.paymentMethod}</td>
                    <td className="p-3 font-extrabold en-font">
                      ৳{o.totalAmount.toLocaleString()}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold en-font">
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
