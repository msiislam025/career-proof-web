"use client";

import { useCareerProof } from "@/context/CareerProofContext";

export default function SoftwareErpSection() {
  const { openSoftwareDemo, openQuoteModal } = useCareerProof();

  return (
    <section id="software-erp" className="py-16 sm:py-24 bg-brand-navy text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 text-sky-400 text-xs font-bold uppercase tracking-wider en-font mb-3">
              <i className="fa-solid fa-microchip" /> Career Proof Tech &amp; Software Wing
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold">
              আপনার ব্যবসার জন্য আধুনিক <span className="text-amber-400">ERP ও POS সফটওয়্যার</span>
            </h2>
            <p className="text-slate-300 mt-2 max-w-2xl">
              আমাদের অভিজ্ঞ সফটওয়্যার ইঞ্জিনিয়ারিং টিম তৈরি করছে সুপার-ফাস্ট ক্লাউড সফটওয়্যার—যা
              চলবে ডেডিকেটেড সাবডোমেইনে (
              <code className="text-emerald-400 en-font">app.careerproof.com</code>), কোনো জ্যাম বা
              বাফারিং ছাড়াই।
            </p>
          </div>
          <button
            type="button"
            onClick={() => openSoftwareDemo("ERP")}
            className="self-start lg:self-end px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm shadow-lg transition-all flex items-center gap-2 en-font"
          >
            <i className="fa-solid fa-desktop" /> Launch Live Cloud Demo
          </button>
        </div>

        {/* 3 Software Solution Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-12">
          {/* Software 1: Shop POS */}
          <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-7 flex flex-col justify-between hover:border-emerald-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-cash-register" />
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                  দোকান ও শোরুম
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Smart Shop &amp; Retail POS Software</h3>
              <p className="text-slate-400 text-sm mb-5">
                সুপারশপ, ফার্মেসি, ইলেকট্রনিক্স বা ফ্যাশন শোরুমের ইনভেন্টরি, বারকোড বিলিং,
                বাকি-বকেয়া এবং দৈনিক লাভ-ক্ষতির নিখুঁত হিসাব।
              </p>
              <ul className="space-y-2 text-sm text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-emerald-400 text-xs" /> ইনস্ট্যান্ট ইনভয়েস
                  ও বারকোড প্রিন্ট
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-emerald-400 text-xs" /> স্টক অ্যালার্ট ও
                  সাপ্লায়ার ম্যানেজমেন্ট
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-emerald-400 text-xs" /> মোবাইল থেকে লাইভ
                  সেলস রিপোর্ট
                </li>
              </ul>
            </div>
            <div className="space-y-2.5 pt-4 border-t border-slate-700">
              <button
                type="button"
                onClick={() => openSoftwareDemo("POS")}
                className="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/40 font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-play" /> লাইভ POS ডেমো চালিয়ে দেখুন
              </button>
            </div>
          </div>

          {/* Software 2: Enterprise & Construction ERP */}
          <div className="bg-slate-800/70 border border-amber-500/40 rounded-2xl p-7 flex flex-col justify-between relative shadow-xl">
            <div className="absolute -top-3 right-6 bg-amber-400 text-slate-950 text-[11px] font-extrabold px-3 py-0.5 rounded-full uppercase en-font">
              Most Popular
            </div>
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-building-shield" />
                </div>
                <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">
                  কোম্পানি ও কনস্ট্রাকশন
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Corporate &amp; Construction ERP</h3>
              <p className="text-slate-400 text-sm mb-5">
                ডেভেলপার কোম্পানি, ফ্যাক্টরি ও কর্পোরেট অফিসের জন্য একাউন্টিং, HR-পেরোল, প্রজেক্ট
                কস্টিং এবং ম্যাটেরিয়াল ট্র্যাকিং সফটওয়্যার।
              </p>
              <ul className="space-y-2 text-sm text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-amber-400 text-xs" /> প্রজেক্ট-ভিত্তিক
                  বাজেট ও সাইট খরচ ট্র্যাকিং
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-amber-400 text-xs" /> এমপ্লয়ি অ্যাটেনডেন্স ও
                  অটো পেরোল
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-amber-400 text-xs" /> মাল্টি-ব্রাঞ্চ
                  রোল-বেজড সিকিউরিটি
                </li>
              </ul>
            </div>
            <div className="space-y-2.5 pt-4 border-t border-slate-700">
              <button
                type="button"
                onClick={() => openSoftwareDemo("ERP")}
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-play" /> লাইভ ERP ডেমো চালিয়ে দেখুন
              </button>
            </div>
          </div>

          {/* Software 3: Custom Web & App */}
          <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-7 flex flex-col justify-between hover:border-sky-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-code" />
                </div>
                <span className="text-xs font-semibold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full">
                  কাস্টম ডেভেলপমেন্ট
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Custom Web, SaaS &amp; Mobile App</h3>
              <p className="text-slate-400 text-sm mb-5">
                আপনার ব্যবসার ইউনিক আইডিয়া অনুযায়ী কাস্টম ই-কমার্স, এডটেক প্ল্যাটফর্ম, কিংবা
                অ্যান্ড্রয়েড/iOS মোবাইল অ্যাপ্লিকেশন ডেভেলপমেন্ট।
              </p>
              <ul className="space-y-2 text-sm text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-sky-400 text-xs" /> আধুনিক React, Laravel ও
                  Cloud আর্কিটেকচার
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-sky-400 text-xs" /> বিকাশ, নগদ ও পেমেন্ট
                  গেটওয়ে ইন্টিগ্রেশন
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-sky-400 text-xs" /> ২৪/৭ ডেডিকেটেড
                  টেকনিক্যাল সাপোর্ট
                </li>
              </ul>
            </div>
            <div className="space-y-2.5 pt-4 border-t border-slate-700">
              <button
                type="button"
                onClick={openQuoteModal}
                className="w-full py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500 text-sky-400 hover:text-slate-950 border border-sky-500/40 font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-file-signature" /> কাস্টম কোটেশন চান
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

