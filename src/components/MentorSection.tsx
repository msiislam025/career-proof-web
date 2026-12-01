"use client";

import { FormEvent, useState } from "react";
import { useCareerProof } from "@/context/CareerProofContext";

export default function MentorSection() {
  const { showToast } = useCareerProof();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [expertise, setExpertise] = useState("AI & Cloud Video");
  const [topic, setTopic] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const handleMentorSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/mentors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, expertise, topic }),
      });
      if (!res.ok) {
        const data = await res.json();
        showToast(data.error || "আবেদন জমা দেওয়া যায়নি।");
        return;
      }
      setName("");
      setPhone("");
      setExpertise("AI & Cloud Video");
      setTopic("");
      showToast("ধন্যবাদ! মেন্টর হিসেবে আপনার আবেদন ডাটাবেজে জমা হয়েছে।");
    } catch {
      showToast("সার্ভারের সাথে সংযোগ করা যায়নি।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="become-mentor" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-brand-navy via-slate-900 to-emerald-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-bold uppercase tracking-wider en-font">
              <i className="fa-solid fa-handshake" /> Instructor Royalty Partner Program
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
              আপনি কি নিজের স্কিল শেয়ার করে{" "}
              <span className="text-emerald-400">রয়্যালটি ইনকাম</span> করতে চান?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              আপনি যদি AI, সফটওয়্যার ডেভেলপমেন্ট, সিভিল ইঞ্জিনিয়ারিং, ভিডিও এডিটিং বা কর্পোরেট
              সেক্টরে দক্ষ হয়ে থাকেন—তবে <strong className="text-white">Career Proof</strong>-এ
              মেন্টর হিসেবে যুক্ত হয়ে কোর্স পাবলিশ করুন। মার্কেটিং, টেকনোলজি ও পেমেন্ট গেটওয়ে
              আমাদের; প্রতিটি সেল থেকে আপনি পাবেন আকর্ষণীয়{" "}
              <strong>রয়্যালটি শেয়ার (Up to 60%)</strong>।
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                <div className="text-emerald-400 font-bold text-lg en-font">Up to 60%</div>
                <div className="text-xs text-slate-300">প্রতি কোর্স সেলে রয়্যালটি আয়</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                <div className="text-amber-400 font-bold text-lg">Zero Tech Hassle</div>
                <div className="text-xs text-slate-300">ভিডিও হোস্টিং ও মার্কেটিং সাপোর্ট</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                <div className="text-sky-400 font-bold text-lg">Monthly Payout</div>
                <div className="text-xs text-slate-300">সরাসরি ব্যাংক বা বিকাশে পেমেন্ট</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-2xl">
            <h3 className="text-xl font-bold text-brand-navy mb-1">মেন্টর হিসেবে আবেদন করুন</h3>
            <p className="text-xs text-slate-500 mb-4">
              আপনার তথ্য দিন, আমাদের একাডেমিক টিম ২৪ ঘণ্টার মধ্যে যোগাযোগ করবে।
            </p>

            <form onSubmit={handleMentorSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  আপনার নাম *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: ইঞ্জিনিয়ার তানভীর আহমেদ"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    মোবাইল নম্বর *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500 en-font"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    দক্ষতার বিষয় *
                  </label>
                  <select
                    value={expertise}
                    onChange={(e) => setExpertise(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500 bg-white"
                  >
                    <option>AI &amp; Cloud Video</option>
                    <option>Civil Engineering</option>
                    <option>Video Editing &amp; Design</option>
                    <option>Software / Programming</option>
                    <option>Career &amp; Productivity</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  প্রস্তাবিত কোর্সের টপিক
                </label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="যেমন: Cloud AI দিয়ে প্রফেশনাল ভিডিও মেকিং"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-navy hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span>আবেদন জমা দিন</span>
                <i className="fa-solid fa-paper-plane" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

