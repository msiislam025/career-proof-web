"use client";

import { FormEvent, useState } from "react";
import { useCareerProof } from "@/context/CareerProofContext";

export default function LoginModal() {
  const { isLoginOpen, closeLoginModal, showToast } = useCareerProof();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  if (!isLoginOpen) return null;

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIdentifier("");
    setPassword("");
    closeLoginModal();
    showToast("সফলভাবে Career Proof ড্যাশবোর্ডে লগইন হয়েছে!");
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
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
        >
          <i className="fa-solid fa-xmark" />
        </button>
        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-xl bg-brand-navy text-emerald-400 flex items-center justify-center text-xl mx-auto mb-2">
            <i className="fa-solid fa-shield-halved" />
          </div>
          <h3 className="text-xl font-bold text-brand-navy">Career Proof অ্যাকাউন্ট লগইন</h3>
          <p className="text-xs text-slate-500">স্টুডেন্ট ড্যাশবোর্ড বা মেন্টর প্যানেলে প্রবেশ করুন</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              ইমেইল বা মোবাইল নম্বর
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="student@careerproof.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">পাসওয়ার্ড</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-brand-navy hover:bg-emerald-600 text-white font-bold text-sm transition-colors"
          >
            লগইন করুন
          </button>
        </form>
      </div>
    </div>
  );
}

