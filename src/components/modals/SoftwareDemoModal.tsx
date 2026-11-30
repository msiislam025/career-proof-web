"use client";

import { useCareerProof } from "@/context/CareerProofContext";

export default function SoftwareDemoModal() {
  const { isDemoOpen, demoMode, setDemoMode, closeSoftwareDemo, openQuoteModal } =
    useCareerProof();

  if (!isDemoOpen) return null;

  return (
    <div
      id="software-demo-modal"
      onClick={closeSoftwareDemo}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-mode-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 text-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-700"
      >
        {/* Simulated Browser Top Bar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>
          <div className="flex-1 max-w-md bg-slate-900 border border-slate-700 rounded-lg px-3 py-1 text-xs text-emerald-400 font-mono flex items-center justify-between">
            <span>
              <i className="fa-solid fa-lock text-emerald-500 mr-1.5" />
              https://app.careerproof.com/dashboard
            </span>
            <span className="text-[10px] bg-emerald-500/20 px-1.5 py-0.5 rounded">LIVE CLOUD</span>
          </div>
          <button
            type="button"
            onClick={closeSoftwareDemo}
            aria-label="Close demo"
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Interactive Subdomain Dashboard Content */}
        <div className="p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 flex-wrap">
                <span className="text-emerald-400">CareerProof Cloud</span> &mdash;{" "}
                <span id="demo-mode-title">
                  {demoMode === "ERP"
                    ? "Corporate & Construction ERP Dashboard"
                    : "Retail & Shop POS Billing Terminal"}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                সাবডোমেইন আর্কিটেকচার প্রিভিউ: আপনার ক্লায়েন্টরা কোনো জ্যাম ছাড়াই সরাসরি এই
                ড্যাশবোর্ডে কাজ করবে।
              </p>
            </div>
            <div className="flex gap-2 en-font text-xs">
              <button
                id="tab-erp"
                type="button"
                onClick={() => setDemoMode("ERP")}
                className={
                  demoMode === "ERP"
                    ? "px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold"
                    : "px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-semibold"
                }
              >
                ERP Mode
              </button>
              <button
                id="tab-pos"
                type="button"
                onClick={() => setDemoMode("POS")}
                className={
                  demoMode === "POS"
                    ? "px-3 py-1.5 rounded-lg bg-emerald-400 text-slate-950 font-bold"
                    : "px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-semibold"
                }
              >
                Shop POS Mode
              </button>
            </div>
          </div>

          {/* Dynamic Demo Body */}
          <div id="demo-dashboard-body" className="mt-6">
            {demoMode === "ERP" ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 en-font">
                  <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                    <div className="text-xs text-slate-400">Active Construction Projects</div>
                    <div className="text-2xl font-extrabold text-emerald-400 mt-1">12 Sites</div>
                    <div className="text-[11px] text-emerald-300 mt-1">All on schedule</div>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                    <div className="text-xs text-slate-400">Monthly Expense &amp; BOQ</div>
                    <div className="text-2xl font-extrabold text-amber-400 mt-1">৳48,50,000</div>
                    <div className="text-[11px] text-slate-400 mt-1">98.2% Budget Accuracy</div>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                    <div className="text-xs text-slate-400">Active Staff &amp; Engineers</div>
                    <div className="text-2xl font-extrabold text-sky-400 mt-1">84 Employees</div>
                    <div className="text-[11px] text-slate-400 mt-1">Biometric Synced</div>
                  </div>
                </div>
                <div className="bg-slate-800/60 border border-slate-700 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-slate-800 text-xs font-bold text-slate-300 flex justify-between gap-2 flex-wrap">
                    <span>Live Project Costing &amp; Status</span>
                    <span className="text-emerald-400">
                      Server Response: 42ms (Singapore Cloud)
                    </span>
                  </div>
                  <div className="p-4 overflow-x-auto">
                    <table className="w-full text-left text-xs en-font">
                      <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                          <th className="pb-2">Project Name</th>
                          <th className="pb-2">Site Engineer</th>
                          <th className="pb-2">Progress</th>
                          <th className="pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-200">
                        <tr>
                          <td className="py-2.5 font-semibold">Uttara Commercial Tower</td>
                          <td className="py-2.5">Engr. Tareq</td>
                          <td className="py-2.5">78%</td>
                          <td className="py-2.5">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                              Active
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-semibold">Mirpur Green Residency</td>
                          <td className="py-2.5">Engr. Nayeem</td>
                          <td className="py-2.5">45%</td>
                          <td className="py-2.5">
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                              Material Dispatch
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 en-font">
                  <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                    <div className="text-xs text-slate-400">Today&apos;s Total Sales</div>
                    <div className="text-2xl font-extrabold text-emerald-400 mt-1">৳1,24,800</div>
                    <div className="text-[11px] text-emerald-300 mt-1">+18% vs yesterday</div>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                    <div className="text-xs text-slate-400">Invoices Generated</div>
                    <div className="text-2xl font-extrabold text-sky-400 mt-1">96 Bills</div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Barcode &amp; Thermal Ready
                    </div>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                    <div className="text-xs text-slate-400">Low Stock Alerts</div>
                    <div className="text-2xl font-extrabold text-amber-400 mt-1">4 Items</div>
                    <div className="text-[11px] text-amber-300 mt-1">Auto-Reorder Ready</div>
                  </div>
                </div>
                <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-300">
                    <strong className="text-white block text-sm mb-1">
                      সুপার-ফাস্ট বিলিং ও ইনভেন্টরি কন্ট্রোল
                    </strong>
                    আপনার দোকানের প্রতিটি সেলস রিয়েল-টাইমে আপডেট হবে এবং মালিক পৃথিবীর যেকোনো
                    প্রান্ত থেকে মোবাইল অ্যাপে হিসাব দেখতে পারবেন।
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      closeSoftwareDemo();
                      openQuoteModal();
                    }}
                    className="shrink-0 px-4 py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    আপনার দোকানের জন্য নিন
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

