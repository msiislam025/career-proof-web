"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useCareerProof } from "@/context/CareerProofContext";

type AdminTab = "overview" | "courses" | "products" | "orders" | "quotes" | "mentors" | "users";

interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  completedOrders: number;
  pendingOrders: number;
  totalCourses: number;
  totalProducts: number;
  newQuotes: number;
  totalQuotes: number;
  pendingMentors: number;
  totalUsers: number;
}

interface AdminCourse {
  id: number;
  category: string;
  categoryLabel: string;
  title: string;
  mentor: string;
  lessons: string;
  price: number;
  oldPrice: number;
  modules: string[];
  isPublished: boolean;
}

interface AdminProduct {
  id: number;
  title: string;
  cartName: string;
  badge: string;
  description: string;
  price: number;
  oldPrice: number;
  isPublished: boolean;
}

interface AdminOrder {
  id: number;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  paymentMethod: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: { id: number; itemName: string; itemType: string; price: number }[];
}

interface AdminQuote {
  id: number;
  orgName: string;
  phone: string;
  serviceType: string;
  requirements: string;
  status: string;
  createdAt: string;
}

interface AdminMentorApp {
  id: number;
  name: string;
  phone: string;
  expertise: string;
  topic: string;
  status: string;
  createdAt: string;
}

interface AdminUserRow {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  createdAt: string;
  _count: { orders: number };
}

interface OverviewPayload {
  stats: AdminStats;
  courses: AdminCourse[];
  products: AdminProduct[];
  orders: AdminOrder[];
  quotes: AdminQuote[];
  mentorApplications: AdminMentorApp[];
  users: AdminUserRow[];
}

export default function AdminDashboardClient({
  initialUser,
}: {
  initialUser: { id: number; name: string; email: string; role: string } | null;
}) {
  const { setUser, logout } = useCareerProof();
  const [adminUser, setAdminUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(Boolean(initialUser));
  const [toast, setToast] = useState<string | null>(null);

  // Admin Login state (when not logged in as admin)
  const [loginEmail, setLoginEmail] = useState("admin@careerproof.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Course form state
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);
  const [courseForm, setCourseForm] = useState({
    title: "",
    category: "ai-video",
    mentor: "",
    lessons: "24টি প্র্যাকটিক্যাল লেসন",
    price: "1490",
    oldPrice: "2500",
    modulesText: "মডিউল ১: পরিচিতি ও সেটআপ\nমডিউল ২: প্র্যাকটিক্যাল প্রজেক্ট",
  });

  // Product form state
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [productForm, setProductForm] = useState({
    title: "",
    cartName: "",
    badge: "Excel Toolkit",
    description: "",
    price: "490",
    oldPrice: "950",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (adminUser) {
      fetchOverview();
    }
  }, [adminUser, fetchOverview]);

  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: loginEmail, password: loginPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "লগইন ব্যর্থ হয়েছে");
        return;
      }
      if (json.user.role !== "ADMIN") {
        setLoginError("এই অ্যাকাউন্টে অ্যাডমিন অ্যাক্সেস নেই।");
        return;
      }
      setUser(json.user);
      setAdminUser(json.user);
    } catch {
      setLoginError("সার্ভারের সাথে সংযোগ করা যায়নি।");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSaveCourse = async (e: FormEvent) => {
    e.preventDefault();
    const modules = courseForm.modulesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: courseForm.title,
      category: courseForm.category,
      mentor: courseForm.mentor,
      lessons: courseForm.lessons,
      price: Number(courseForm.price),
      oldPrice: Number(courseForm.oldPrice),
      modules,
    };

    const url = editingCourseId ? `/api/courses/${editingCourseId}` : "/api/courses";
    const method = editingCourseId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      notify(editingCourseId ? "কোর্স আপডেট হয়েছে!" : "নতুন কোর্স যোগ হয়েছে!");
      setShowCourseForm(false);
      setEditingCourseId(null);
      fetchOverview();
    } else {
      const err = await res.json();
      notify(err.error || "সমস্যা হয়েছে");
    }
  };

  const handleDeleteCourse = async (id: number) => {
    const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("কোর্স ডিলিট হয়েছে।");
      fetchOverview();
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      title: productForm.title,
      cartName: productForm.cartName || productForm.title,
      badge: productForm.badge,
      description: productForm.description,
      price: Number(productForm.price),
      oldPrice: Number(productForm.oldPrice),
    };

    const url = editingProductId ? `/api/products/${editingProductId}` : "/api/products";
    const method = editingProductId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      notify(editingProductId ? "প্রোডাক্ট আপডেট হয়েছে!" : "নতুন প্রোডাক্ট যোগ হয়েছে!");
      setShowProductForm(false);
      setEditingProductId(null);
      fetchOverview();
    } else {
      const err = await res.json();
      notify(err.error || "সমস্যা হয়েছে");
    }
  };

  const handleDeleteProduct = async (id: number) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("প্রোডাক্ট ডিলিট হয়েছে।");
      fetchOverview();
    }
  };

  const handleOrderStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify("অর্ডার স্ট্যাটাস আপডেট হয়েছে।");
      fetchOverview();
    }
  };

  const handleQuoteStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/quotes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify("কোটেশন স্ট্যাটাস আপডেট হয়েছে।");
      fetchOverview();
    }
  };

  const handleMentorStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/mentors/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify("মেন্টর আবেদন আপডেট হয়েছে।");
      fetchOverview();
    }
  };

  if (!adminUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-7 shadow-2xl border border-slate-200">
          <div className="text-center mb-5">
            <div className="w-12 h-12 rounded-xl bg-brand-navy text-emerald-400 flex items-center justify-center text-xl mx-auto mb-3">
              <i className="fa-solid fa-shield-halved" />
            </div>
            <h1 className="text-xl font-bold text-brand-navy">Career Proof Admin Panel</h1>
            <p className="text-xs text-slate-500 mt-1">
              অ্যাডমিন ড্যাশবোর্ডে প্রবেশ করতে লগইন করুন
            </p>
          </div>

          {loginError && (
            <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm en-font"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="admin123"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-brand-navy hover:bg-emerald-600 text-white font-bold text-sm transition-colors"
            >
              {loggingIn ? "Signing in..." : "Sign In to Admin"}
            </button>
          </form>

          <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 en-font">
            Demo Admin: <code>admin@careerproof.com</code> / <code>admin123</code>
          </div>
          <div className="mt-4 text-center">
            <Link href="/" className="text-xs font-semibold text-emerald-600 hover:underline">
              &larr; Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "fa-solid fa-chart-pie" },
    { id: "courses", label: "Courses", icon: "fa-solid fa-graduation-cap" },
    { id: "products", label: "Digital Store", icon: "fa-solid fa-box-open" },
    { id: "orders", label: "Orders", icon: "fa-solid fa-receipt" },
    { id: "quotes", label: "ERP Quotes", icon: "fa-solid fa-file-invoice" },
    { id: "mentors", label: "Mentors", icon: "fa-solid fa-chalkboard-user" },
    { id: "users", label: "Users", icon: "fa-solid fa-users" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="bg-brand-navy text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <i className="fa-solid fa-shield-halved" />
              </div>
              <span className="font-extrabold text-lg en-font">
                Career<span className="text-emerald-400">Proof</span>{" "}
                <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded ml-1">
                  ADMIN
                </span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-slate-300 en-font">
              {adminUser.email}
            </span>
            <Link
              href="/"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
            >
              <i className="fa-solid fa-arrow-up-right-from-square mr-1" /> Storefront
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout();
                setAdminUser(null);
              }}
              className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-brand-navy text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-500/40 text-xs font-bold flex items-center gap-2">
          <i className="fa-solid fa-circle-check text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
        {/* Nav Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all en-font ${
                activeTab === t.id
                  ? "bg-brand-navy text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-emerald-500"
              }`}
            >
              <i className={t.icon} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {loading || !data ? (
          <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-200">
            <i className="fa-solid fa-spinner fa-spin text-2xl text-emerald-600 mb-2" />
            <p className="text-sm font-medium">Loading live database data...</p>
          </div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <div className="text-xs font-bold text-slate-500 en-font">Total Revenue</div>
                    <div className="text-2xl font-extrabold text-emerald-600 mt-1 en-font">
                      ৳{data.stats.totalRevenue.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {data.stats.completedOrders} completed orders
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <div className="text-xs font-bold text-slate-500 en-font">Courses &amp; Store</div>
                    <div className="text-2xl font-extrabold text-brand-navy mt-1 en-font">
                      {data.stats.totalCourses} / {data.stats.totalProducts}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">Courses / Digital Assets</div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <div className="text-xs font-bold text-slate-500 en-font">ERP Quote Leads</div>
                    <div className="text-2xl font-extrabold text-amber-600 mt-1 en-font">
                      {data.stats.newQuotes} New
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {data.stats.totalQuotes} total requests
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <div className="text-xs font-bold text-slate-500 en-font">Users &amp; Mentors</div>
                    <div className="text-2xl font-extrabold text-sky-600 mt-1 en-font">
                      {data.stats.totalUsers}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {data.stats.pendingMentors} pending mentor apps
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <h2 className="font-bold text-brand-navy mb-3 text-sm en-font">Recent Orders</h2>
                    <div className="space-y-2.5">
                      {data.orders.slice(0, 5).map((o) => (
                        <div
                          key={o.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                        >
                          <div>
                            <div className="font-bold text-brand-navy">
                              {o.customerName}{" "}
                              <span className="text-slate-400 en-font">({o.orderNumber})</span>
                            </div>
                            <div className="text-slate-500 en-font">
                              {o.paymentMethod} • {o.items.length} item(s)
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-extrabold text-emerald-600 en-font">
                              ৳{o.totalAmount.toLocaleString()}
                            </div>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 en-font">
                              {o.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <h2 className="font-bold text-brand-navy mb-3 text-sm en-font">
                      Recent ERP/POS Quote Requests
                    </h2>
                    <div className="space-y-2.5">
                      {data.quotes.slice(0, 5).map((q) => (
                        <div
                          key={q.id}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
                        >
                          <div>
                            <div className="font-bold text-brand-navy">{q.orgName}</div>
                            <div className="text-slate-500">{q.serviceType}</div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 en-font">
                            {q.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* COURSES TAB */}
            {activeTab === "courses" && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-brand-navy text-base">
                    Courses Management ({data.courses.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourseId(null);
                      setCourseForm({
                        title: "",
                        category: "ai-video",
                        mentor: "",
                        lessons: "24টি প্র্যাকটিক্যাল লেসন",
                        price: "1490",
                        oldPrice: "2500",
                        modulesText: "মডিউল ১: পরিচিতি ও সেটআপ\nমডিউল ২: প্র্যাকটিক্যাল প্রজেক্ট",
                      });
                      setShowCourseForm(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    + Add Course
                  </button>
                </div>

                {showCourseForm && (
                  <form
                    onSubmit={handleSaveCourse}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Course Title *"
                        value={courseForm.title}
                        onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                      <select
                        value={courseForm.category}
                        onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="ai-video">AI &amp; Cloud Video</option>
                        <option value="civil">Civil &amp; Engineering</option>
                        <option value="career">Career &amp; Productivity</option>
                      </select>
                      <input
                        type="text"
                        required
                        placeholder="Mentor Name *"
                        value={courseForm.mentor}
                        onChange={(e) => setCourseForm({ ...courseForm, mentor: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Lessons (e.g. 28টি লেসন)"
                        value={courseForm.lessons}
                        onChange={(e) => setCourseForm({ ...courseForm, lessons: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                      <input
                        type="number"
                        required
                        placeholder="Price (BDT) *"
                        value={courseForm.price}
                        onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm en-font"
                      />
                      <input
                        type="number"
                        required
                        placeholder="Old Price (BDT)"
                        value={courseForm.oldPrice}
                        onChange={(e) => setCourseForm({ ...courseForm, oldPrice: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm en-font"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Modules (one per line)"
                      value={courseForm.modulesText}
                      onChange={(e) =>
                        setCourseForm({ ...courseForm, modulesText: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-brand-navy text-white text-xs font-bold"
                      >
                        {editingCourseId ? "Update Course" : "Create Course"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCourseForm(false)}
                        className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                      <tr>
                        <th className="p-3">Title</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Mentor</th>
                        <th className="p-3">Price</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data.courses.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50">
                          <td className="p-3 font-bold text-brand-navy">{c.title}</td>
                          <td className="p-3 en-font">{c.categoryLabel}</td>
                          <td className="p-3">{c.mentor}</td>
                          <td className="p-3 font-bold en-font">৳{c.price.toLocaleString()}</td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCourseId(c.id);
                                setCourseForm({
                                  title: c.title,
                                  category: c.category,
                                  mentor: c.mentor,
                                  lessons: c.lessons,
                                  price: String(c.price),
                                  oldPrice: String(c.oldPrice),
                                  modulesText: c.modules.join("\n"),
                                });
                                setShowCourseForm(true);
                              }}
                              className="text-sky-600 hover:underline font-bold"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCourse(c.id)}
                              className="text-red-600 hover:underline font-bold"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PRODUCTS TAB */}
            {activeTab === "products" && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-brand-navy text-base">
                    Digital Store Products ({data.products.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setProductForm({
                        title: "",
                        cartName: "",
                        badge: "Excel Toolkit",
                        description: "",
                        price: "490",
                        oldPrice: "950",
                      });
                      setShowProductForm(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    + Add Product
                  </button>
                </div>

                {showProductForm && (
                  <form
                    onSubmit={handleSaveProduct}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Product Title *"
                        value={productForm.title}
                        onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Badge (e.g. Excel Toolkit)"
                        value={productForm.badge}
                        onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                      <input
                        type="number"
                        required
                        placeholder="Price (BDT) *"
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm en-font"
                      />
                      <input
                        type="number"
                        required
                        placeholder="Old Price (BDT)"
                        value={productForm.oldPrice}
                        onChange={(e) =>
                          setProductForm({ ...productForm, oldPrice: e.target.value })
                        }
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm en-font"
                      />
                    </div>
                    <textarea
                      rows={2}
                      required
                      placeholder="Short description *"
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-brand-navy text-white text-xs font-bold"
                      >
                        {editingProductId ? "Update Product" : "Create Product"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowProductForm(false)}
                        className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                      <tr>
                        <th className="p-3">Title</th>
                        <th className="p-3">Badge</th>
                        <th className="p-3">Price</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data.products.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50">
                          <td className="p-3 font-bold text-brand-navy">{p.title}</td>
                          <td className="p-3 en-font">{p.badge}</td>
                          <td className="p-3 font-bold en-font">৳{p.price}</td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProductId(p.id);
                                setProductForm({
                                  title: p.title,
                                  cartName: p.cartName,
                                  badge: p.badge,
                                  description: p.description,
                                  price: String(p.price),
                                  oldPrice: String(p.oldPrice),
                                });
                                setShowProductForm(true);
                              }}
                              className="text-sky-600 hover:underline font-bold"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(p.id)}
                              className="text-red-600 hover:underline font-bold"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 overflow-x-auto">
                <h2 className="font-bold text-brand-navy text-base mb-4">
                  Orders &amp; Payments ({data.orders.length})
                </h2>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                    <tr>
                      <th className="p-3">Order #</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Items</th>
                      <th className="p-3">Method</th>
                      <th className="p-3">Total</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.orders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold en-font">{o.orderNumber}</td>
                        <td className="p-3">
                          <div className="font-bold text-brand-navy">{o.customerName}</div>
                          <div className="text-slate-500 en-font">{o.customerPhone}</div>
                        </td>
                        <td className="p-3">
                          {o.items.map((it) => it.itemName).join(", ")}
                        </td>
                        <td className="p-3 en-font">{o.paymentMethod}</td>
                        <td className="p-3 font-extrabold en-font">
                          ৳{o.totalAmount.toLocaleString()}
                        </td>
                        <td className="p-3">
                          <select
                            value={o.status}
                            onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                            className="px-2 py-1 rounded border border-slate-300 bg-white text-xs font-bold en-font"
                          >
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="PENDING">PENDING</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* QUOTES TAB */}
            {activeTab === "quotes" && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 overflow-x-auto">
                <h2 className="font-bold text-brand-navy text-base mb-4">
                  ERP &amp; Software Quote Requests ({data.quotes.length})
                </h2>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                    <tr>
                      <th className="p-3">Organization</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Service</th>
                      <th className="p-3">Requirements</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.quotes.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-brand-navy">{q.orgName}</td>
                        <td className="p-3 en-font">{q.phone}</td>
                        <td className="p-3">{q.serviceType}</td>
                        <td className="p-3 max-w-xs">{q.requirements || "—"}</td>
                        <td className="p-3">
                          <select
                            value={q.status}
                            onChange={(e) => handleQuoteStatus(q.id, e.target.value)}
                            className="px-2 py-1 rounded border border-slate-300 bg-white text-xs font-bold en-font"
                          >
                            <option value="NEW">NEW</option>
                            <option value="CONTACTED">CONTACTED</option>
                            <option value="QUOTED">QUOTED</option>
                            <option value="CLOSED">CLOSED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* MENTORS TAB */}
            {activeTab === "mentors" && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 overflow-x-auto">
                <h2 className="font-bold text-brand-navy text-base mb-4">
                  Mentor Applications ({data.mentorApplications.length})
                </h2>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Expertise</th>
                      <th className="p-3">Proposed Topic</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.mentorApplications.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-brand-navy">{m.name}</td>
                        <td className="p-3 en-font">{m.phone}</td>
                        <td className="p-3 en-font">{m.expertise}</td>
                        <td className="p-3">{m.topic}</td>
                        <td className="p-3">
                          <select
                            value={m.status}
                            onChange={(e) => handleMentorStatus(m.id, e.target.value)}
                            className="px-2 py-1 rounded border border-slate-300 bg-white text-xs font-bold en-font"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="APPROVED">APPROVED</option>
                            <option value="REJECTED">REJECTED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* USERS TAB */}
            {activeTab === "users" && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 overflow-x-auto">
                <h2 className="font-bold text-brand-navy text-base mb-4">
                  Registered Users ({data.users.length})
                </h2>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase en-font border-b">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Orders</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-brand-navy">{u.name}</td>
                        <td className="p-3 en-font">{u.email}</td>
                        <td className="p-3 en-font">{u.phone || "—"}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold en-font ${
                              u.role === "ADMIN"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="p-3 font-bold en-font">{u._count.orders}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
