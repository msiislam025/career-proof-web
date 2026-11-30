"use client";

import { useCareerProof } from "@/context/CareerProofContext";

export default function SocialHubSection() {
  const { showToast } = useCareerProof();

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <span className="text-emerald-600 font-bold text-sm uppercase tracking-wider en-font">
            Learn For Free &bull; @careerproof
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mt-1">
            আমাদের সোশ্যাল মিডিয়া ও ফ্রি টিউটোরিয়াল হাব
          </h2>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href="#social-hub"
            onClick={() => showToast("YouTube চ্যানেল @careerproof ভিজিট করছেন!")}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
          >
            <i className="fa-brands fa-youtube text-base" /> YouTube
          </a>
          <a
            href="#social-hub"
            onClick={() => showToast("Facebook পেজ Career Proof ভিজিট করছেন!")}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
          >
            <i className="fa-brands fa-facebook text-base" /> Facebook
          </a>
          <a
            href="#social-hub"
            onClick={() => showToast("TikTok অ্যাকাউন্ট @careerproof ভিজিট করছেন!")}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
          >
            <i className="fa-brands fa-tiktok text-base" /> TikTok
          </a>
          <a
            href="#social-hub"
            onClick={() => showToast("Instagram @careerproof ভিজিট করছেন!")}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
          >
            <i className="fa-brands fa-instagram text-base" /> Instagram
          </a>
        </div>
      </div>

      <div id="social-hub" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Free Video Card 1 */}
        <div
          onClick={() => showToast("ফ্রি ইউটিউব টিউটোরিয়াল প্লে হচ্ছে...")}
          className="cursor-pointer bg-white border border-slate-200 rounded-2xl overflow-hidden card-hover group"
        >
          <div className="h-44 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-play ml-1" />
            </div>
            <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded en-font">
              YouTube Tutorial
            </span>
            <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-0.5 rounded en-font">
              18:45
            </span>
          </div>
          <div className="p-5">
            <h4 className="font-bold text-brand-navy group-hover:text-emerald-600 transition-colors">
              ২০২৬ সালে AI ব্যবহার করে কীভাবে নিজের ক্যারিয়ার সুরক্ষিত রাখবেন?
            </h4>
            <p className="text-xs text-slate-500 mt-2">
              ফ্রি গাইডলাইন &bull; Career Proof Official
            </p>
          </div>
        </div>

        {/* Free Video Card 2 */}
        <div
          onClick={() => showToast("Facebook & TikTok শর্টস সিরিজ ওপেন হচ্ছে...")}
          className="cursor-pointer bg-white border border-slate-200 rounded-2xl overflow-hidden card-hover group"
        >
          <div className="h-44 bg-gradient-to-br from-emerald-900 to-slate-900 relative flex items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-bolt" />
            </div>
            <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded en-font">
              FB Reels / TikTok
            </span>
            <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-0.5 rounded en-font">
              01:30
            </span>
          </div>
          <div className="p-5">
            <h4 className="font-bold text-brand-navy group-hover:text-emerald-600 transition-colors">
              দোকানের হিসাব খাতায় না রেখে কেন ক্লাউড POS সফটওয়্যার ব্যবহার করবেন?
            </h4>
            <p className="text-xs text-slate-500 mt-2">বিজনেস অটোমেশন টিপস &bull; Tech Wing</p>
          </div>
        </div>

        {/* Free Video Card 3 */}
        <div
          onClick={() => showToast("Instagram ও YouTube ক্যারিয়ার টিপস ওপেন হচ্ছে...")}
          className="cursor-pointer bg-white border border-slate-200 rounded-2xl overflow-hidden card-hover group"
        >
          <div className="h-44 bg-gradient-to-br from-amber-900 to-slate-900 relative flex items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-play ml-1" />
            </div>
            <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded en-font">
              Career Roadmap
            </span>
            <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-0.5 rounded en-font">
              12:20
            </span>
          </div>
          <div className="p-5">
            <h4 className="font-bold text-brand-navy group-hover:text-emerald-600 transition-colors">
              ফ্রেশার ইঞ্জিনিয়ার ও চাকরিজীবীদের জন্য LinkedIn প্রোফাইল সাজানোর ৫টি গোপন সূত্র
            </h4>
            <p className="text-xs text-slate-500 mt-2">ক্যারিয়ার ডেভেলপমেন্ট &bull; @careerproof</p>
          </div>
        </div>
      </div>
    </section>
  );
}

