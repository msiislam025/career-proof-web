"use client";

import { useCareerProof } from "@/context/CareerProofContext";

export default function Footer() {
  const { openSoftwareDemo } = useCareerProof();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <i className="fa-solid fa-shield-halved" />
              </div>
              <span className="text-xl font-extrabold text-white en-font">
                Career<span className="text-emerald-400">Proof</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              বাংলাদেশের তরুণ প্রজন্ম ও ব্যবসায়ীদের জন্য একটি পূর্ণাঙ্গ EdTech মার্কেটপ্লেস, ডিজিটাল
              প্রোডাক্ট স্টোর এবং কাস্টম সফটওয়্যার সলিউশন প্ল্যাটফর্ম।
            </p>
            <div className="text-xs text-slate-500 en-font">
              Main Domain: <span className="text-slate-300">careerproof.com</span>
              <br />
              Cloud App Portal: <span className="text-emerald-400">app.careerproof.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">একাডেমি ও কোর্স</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#courses" className="hover:text-emerald-400 transition-colors">
                  AI &amp; Prompt Engineering
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-emerald-400 transition-colors">
                  Cloud AI Video Editing
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-emerald-400 transition-colors">
                  Civil Engineering Mastery
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-emerald-400 transition-colors">
                  Time Management &amp; LinkedIn
                </a>
              </li>
              <li>
                <a href="#become-mentor" className="text-amber-400 hover:underline font-semibold">
                  মেন্টর হিসেবে যোগ দিন (Royalty)
                </a>
              </li>
            </ul>
          </div>

          {/* Software & Store */}
          <div>
            <h4 className="text-white font-bold mb-4">সফটওয়্যার ও ডিজিটাল স্টোর</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#software-erp" className="hover:text-emerald-400 transition-colors">
                  দোকানের POS সফটওয়্যার
                </a>
              </li>
              <li>
                <a href="#software-erp" className="hover:text-emerald-400 transition-colors">
                  কোম্পানি ও কনস্ট্রাকশন ERP
                </a>
              </li>
              <li>
                <a href="#digital-store" className="hover:text-emerald-400 transition-colors">
                  ইঞ্জিনিয়ারিং BOQ এক্সেল শিট
                </a>
              </li>
              <li>
                <a href="#digital-store" className="hover:text-emerald-400 transition-colors">
                  AI প্রম্পট ও প্রোডাক্টিভিটি টুলস
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openSoftwareDemo("ERP")}
                  className="text-sky-400 hover:underline en-font"
                >
                  Client Login (app.careerproof.com)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Payment */}
          <div>
            <h4 className="text-white font-bold mb-4">যোগাযোগ ও পেমেন্ট মাধ্যম</h4>
            <ul className="space-y-2.5 text-sm mb-5">
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-location-dot text-emerald-400 mt-1" />
                <span>ঢাকা, বাংলাদেশ (অনলাইন ও কর্পোরেট সাপোর্ট)</span>
              </li>
              <li className="flex items-center gap-2.5 en-font">
                <i className="fa-solid fa-envelope text-emerald-400" />
                <span>support@careerproof.com</span>
              </li>
              <li className="flex items-center gap-2.5 en-font">
                <i className="fa-solid fa-phone text-emerald-400" />
                <span>+880 1700-000000 (10 AM - 8 PM)</span>
              </li>
            </ul>
            {/* Payment Badges */}
            <div className="flex flex-wrap gap-1.5 text-[11px] font-bold en-font">
              <span className="px-2.5 py-1 rounded bg-pink-600 text-white">bKash</span>
              <span className="px-2.5 py-1 rounded bg-orange-600 text-white">Nagad</span>
              <span className="px-2.5 py-1 rounded bg-purple-700 text-white">Rocket</span>
              <span className="px-2.5 py-1 rounded bg-blue-600 text-white">SSLCommerz</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">
                VISA / MC
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="en-font">&copy; 2026 Career Proof (ক্যারিয়ার প্রুফ). All Rights Reserved.</p>
          <div className="flex gap-5">
            <a href="#home" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-slate-300">
              Terms &amp; Conditions
            </a>
            <a href="#home" className="hover:text-slate-300">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

