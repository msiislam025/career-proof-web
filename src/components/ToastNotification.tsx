"use client";

import { useCareerProof } from "@/context/CareerProofContext";

export default function ToastNotification() {
  const { toastMessage, isToastVisible } = useCareerProof();

  return (
    <div
      id="toast"
      className={`fixed bottom-5 right-5 z-50 transform transition-all duration-300 bg-brand-navy text-white px-5 py-3.5 rounded-xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 text-sm font-medium max-w-sm ${
        isToastVisible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0 pointer-events-none"
      }`}
      role="status"
      aria-live="polite"
    >
      <i className="fa-solid fa-circle-check text-emerald-400 text-lg" />
      <span id="toast-message">{toastMessage}</span>
    </div>
  );
}

