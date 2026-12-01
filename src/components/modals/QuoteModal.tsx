"use client";

import { FormEvent, useState } from "react";
import { useCareerProof } from "@/context/CareerProofContext";

export default function QuoteModal() {
  const { isQuoteOpen, closeQuoteModal, showToast } = useCareerProof();
  const [orgName, setOrgName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("দোকান / শোরুম POS সফটওয়্যার");
  const [requirements, setRequirements] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isQuoteOpen) return null;

  const handleQuoteSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orgName, phone, serviceType, requirements }),
      });
      if (!res.ok) {
        const data = await res.json();
        showToast(data.error || "কোটেশন পাঠাতে সমস্যা হয়েছে।");
        return;
      }
      setOrgName("");
      setPhone("");
      setServiceType("দোকান / শোরুম POS সফটওয়্যার");
      setRequirements("");
      closeQuoteModal();
      showToast("আপনার সফটওয়্যার কোটেশন রিকোয়েস্ট ডাটাবেজে সংরক্ষিত হয়েছে!");
    } catch {
      showToast("সার্ভারের সাথে সংযোগ করা যায়নি।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="quote-modal"
      onClick={closeQuoteModal}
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
          onClick={closeQuoteModal}
          aria-label="Close quote modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
        >
          <i className="fa-solid fa-xmark" />
        </button>
        <h3 className="text-xl font-bold text-brand-navy mb-1">কাস্টম সফটওয়্যার / ERP কোটেশন</h3>
        <p className="text-xs text-slate-500 mb-4">
          আপনার ব্যবসার ধরন জানান, আমাদের ইঞ্জিনিয়ারিং টিম ফ্রি কনসালটেশন দেবে।
        </p>
        <form onSubmit={handleQuoteSubmit} className="space-y-3.5">
          <input
            type="text"
            required
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="আপনার নাম / প্রতিষ্ঠানের নাম"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="মোবাইল নম্বর (WhatsApp)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm en-font"
          />
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
          >
            <option>দোকান / শোরুম POS সফটওয়্যার</option>
            <option>কোম্পানি / কনস্ট্রাকশন ERP</option>
            <option>কাস্টম ওয়েবসাইট / ই-কমার্স</option>
            <option>মোবাইল অ্যাপ (Android / iOS)</option>
          </select>
          <textarea
            rows={3}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="আপনার রিকোয়ারমেন্ট সংক্ষেপে লিখুন..."
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm"
          >
            {submitting ? "পাঠানো হচ্ছে..." : "কোটেশন রিকোয়েস্ট পাঠান"}
          </button>
        </form>
      </div>
    </div>
  );
}
