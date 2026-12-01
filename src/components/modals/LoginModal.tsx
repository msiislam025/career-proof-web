"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useCareerProof } from "@/context/CareerProofContext";

export default function LoginModal() {
  const router = useRouter();
  const { isLoginOpen, closeLoginModal, setUser, showToast } = useCareerProof();

  const [tab, setTab] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isLoginOpen) return null;

  const resetForm = () => {
    setName("");
    setIdentifier("");
    setPhone("");
    setPassword("");
    setError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const endpoint = tab === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        tab === "login"
          ? { identifier, password }
          : { name, email: identifier, phone, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "সমস্যা হয়েছে, আবার চেষ্টা করুন।");
        return;
      }

      setUser(data.user);
      resetForm();
      closeLoginModal();
      showToast(
        tab === "login"
          ? `স্বাগতম ${data.user.name}! সফলভাবে লগইন হয়েছে।`
          : `অ্যাকাউন্ট তৈরি হয়েছে! স্বাগতম ${data.user.name}`
      );

      if (data.user.role === "ADMIN") {
        router.push("/admin");
      }
    } catch {
      setError("সার্ভারের সাথে সংযোগ করা যায়নি।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="login-modal"
      onClick={closeLoginModal}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative"
      >
        <button
          type="button"
          onClick={closeLoginModal}
          aria-label="Close login modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="text-center mb-4">
          <div className="w-12 h-12 rounded-xl bg-brand-navy text-emerald-400 flex items-center justify-center text-xl mx-auto mb-2">
            <i className="fa-solid fa-shield-halved" />
          </div>
          <h3 className="text-xl font-bold text-brand-navy">Career Proof অ্যাকাউন্ট</h3>
          <p className="text-xs text-slate-500">স্টুডেন্ট ড্যাশবোর্ড বা অ্যাডমিন প্যানেলে প্রবেশ করুন</p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl mb-4 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setError("");
            }}
            className={`py-2 rounded-lg transition-all ${
              tab === "login" ? "bg-white text-brand-navy shadow-sm" : "text-slate-500"
            }`}
          >
            লগইন (Sign In)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("register");
              setError("");
            }}
            className={`py-2 rounded-lg transition-all ${
              tab === "register" ? "bg-white text-brand-navy shadow-sm" : "text-slate-500"
            }`}
          >
            রেজিস্টার (Sign Up)
          </button>
        </div>

        {error && (
          <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {tab === "register" && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">আপনার নাম *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: তানজিম আহমেদ"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {tab === "login" ? "ইমেইল বা মোবাইল নম্বর" : "ইমেইল *"}
            </label>
            <input
              type={tab === "login" ? "text" : "email"}
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="student@careerproof.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500 en-font"
            />
          </div>

          {tab === "register" && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">মোবাইল নম্বর</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500 en-font"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">পাসওয়ার্ড *</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-brand-navy hover:bg-emerald-600 disabled:opacity-60 text-white font-bold text-sm transition-colors"
          >
            {submitting
              ? "অপেক্ষা করুন..."
              : tab === "login"
              ? "লগইন করুন"
              : "অ্যাকাউন্ট তৈরি করুন"}
          </button>
        </form>

        {tab === "login" && (
          <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1 en-font">
            <div className="font-bold text-slate-700">Demo Accounts:</div>
            <div>
              Admin: <code>admin@careerproof.com</code> / <code>admin123</code>
            </div>
            <div>
              Student: <code>student@careerproof.com</code> / <code>student123</code>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
