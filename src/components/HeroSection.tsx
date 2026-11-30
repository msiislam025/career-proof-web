export default function HeroSection() {
  return (
    <section
      id="home"
      className="hero-pattern text-white pt-12 pb-16 sm:pt-20 sm:pb-24 relative overflow-hidden"
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-emerald-400 text-xs sm:text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>বাংলাদেশের অন্যতম আধুনিক EdTech &amp; Software ইকোসিস্টেম</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-5">
            দক্ষতায় গড়ুন{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
              সুরক্ষিত ক্যারিয়ার
            </span>
            ,<br className="hidden sm:inline" />
            প্রযুক্তিতে বাড়ান <span className="text-amber-400">ব্যবসার গতি</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed mb-8">
            দেশের সেরা মেন্টরদের প্র্যাকটিক্যাল কোর্স (AI, Civil Engineering, Video Editing,
            Career Growth), রেডিমেড ডিজিটাল টুলকিট এবং আপনার ব্যবসার জন্য কাস্টম{" "}
            <strong className="text-white en-font">ERP ও POS সফটওয়্যার</strong>—সবকিছু এখন এক
            প্ল্যাটফর্মে।
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a
              href="#courses"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-base sm:text-lg shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-graduation-cap" />
              <span>কোর্সগুলো এক্সপ্লোর করুন</span>
            </a>
            <a
              href="#software-erp"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-laptop-code text-amber-400" />
              <span>সফটওয়্যার ও ERP ডেমো দেখুন</span>
            </a>
          </div>
        </div>

        {/* 3 Ecosystem Pillar Cards (Quick Jump) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {/* Pillar 1 */}
          <a
            href="#courses"
            className="bg-slate-800/80 backdrop-blur border border-slate-700 hover:border-emerald-500/60 rounded-2xl p-6 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-video" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full en-font">
                01. Academy
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
              স্কিল ও ক্যারিয়ার কোর্স
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI, ক্লাউড ভিডিও এডিটিং, সিভিল ইঞ্জিনিয়ারিং, লিংকডইন ও টাইম ম্যানেজমেন্টের লাইভ ও
              রেকর্ডেড কোর্স।
            </p>
          </a>

          {/* Pillar 2 */}
          <a
            href="#digital-store"
            className="bg-slate-800/80 backdrop-blur border border-slate-700 hover:border-amber-500/60 rounded-2xl p-6 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-folder-open" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full en-font">
                02. Digital Store
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
              ডিজিটাল প্রোডাক্ট ও টুলস
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              ইঞ্জিনিয়ারিং BOQ এক্সেল শিট, AI প্রম্পট প্যাক, প্রোডাক্টিভিটি প্ল্যানার ও প্রফেশনাল
              ই-বুক কালেকশন।
            </p>
          </a>

          {/* Pillar 3 */}
          <a
            href="#software-erp"
            className="bg-slate-800/80 backdrop-blur border border-slate-700 hover:border-sky-500/60 rounded-2xl p-6 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-cubes" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full en-font">
                03. Tech &amp; ERP
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
              কাস্টম সফটওয়্যার ও ERP
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              দোকানের POS সফটওয়্যার, কোম্পানি ERP, ওয়েব ও মোবাইল অ্যাপ ডেভেলপমেন্ট এবং ক্লাউড
              হোস্টিং সেবা।
            </p>
          </a>
        </div>

        {/* Trust & Speed Metrics Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-5xl mx-auto">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white en-font">15+</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">ইন্ডাস্ট্রি-রেডি স্কিল কোর্স</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 en-font">25+</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">অভিজ্ঞ ইন্ডাস্ট্রি মেন্টর</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 en-font">99.9%</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">
              ক্লাউড ERP ও সফটওয়্যার আপটাইম
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-400">বিকাশ / নগদ</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">
              ইনস্ট্যান্ট অটো-অ্যাক্সেস পেমেন্ট
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

