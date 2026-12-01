"use client";

import { FormEvent, useEffect, useState } from "react";
import { useCareerProof } from "@/context/CareerProofContext";

type PaymentMethod = "bKash" | "Nagad" | "Card / Bank";

export default function CartModal() {
  const { user, cart, isCartOpen, closeCartModal, removeFromCart, completeCheckout } =
    useCareerProof();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bKash");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name);
      setCustomerPhone((prev) => prev || user.phone || "");
      setCustomerEmail((prev) => prev || user.email);
    }
  }, [user]);

  if (!isCartOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const res = await completeCheckout({
      customerName,
      customerPhone,
      customerEmail,
      paymentMethod,
    });
    setSubmitting(false);
    if (!res.ok && res.error) {
      setError(res.error);
    }
  };

  return (
    <div
      id="cart-modal"
      onClick={closeCartModal}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200"
      >
        <div className="p-5 bg-brand-navy text-white flex items-center justify-between sticky top-0 z-10">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <i className="fa-solid fa-bag-shopping text-emerald-400" /> আপনার কার্ট ও ইনস্ট্যান্ট
            চেকআউট
          </h3>
          <button
            type="button"
            onClick={closeCartModal}
            aria-label="Close cart"
            className="text-slate-300 hover:text-white"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        <div className="p-5">
          <div id="cart-items-list" className="space-y-3 max-h-48 overflow-y-auto mb-4">
            {cart.length === 0 ? (
              <p className="text-center text-sm text-slate-500 py-6">
                আপনার কার্ট বর্তমানে খালি। কোর্স বা ডিজিটাল প্রোডাক্ট যোগ করুন।
              </p>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="pr-3">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 en-font">
                      {item.type}
                    </span>
                    <div className="text-sm font-bold text-brand-navy mt-1">{item.name}</div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-extrabold text-brand-navy en-font">
                      ৳{item.price.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(idx)}
                      aria-label={`Remove ${item.name}`}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      <i className="fa-solid fa-trash" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleCheckout} className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex justify-between text-base font-bold text-brand-navy">
              <span>সর্বমোট পেমেন্ট (Total):</span>
              <span id="cart-total-amount" className="en-font text-emerald-600 text-xl">
                ৳{total.toLocaleString()}
              </span>
            </div>

            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="আপনার নাম *"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-emerald-500"
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="মোবাইল নম্বর *"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-emerald-500 en-font"
              />
            </div>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="ইমেইল (ঐচ্ছিক - রিসিট ও অ্যাক্সেসের জন্য)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-emerald-500 en-font"
            />

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p className="text-xs font-bold text-slate-700 mb-2">
                পেমেন্ট মেথড সিলেক্ট করুন (Auto-Access):
              </p>
              <div className="grid grid-cols-3 gap-2 text-xs font-bold en-font">
                <label
                  className={`cursor-pointer rounded-lg p-2 text-center ${
                    paymentMethod === "bKash"
                      ? "border-2 border-pink-500 bg-pink-50 text-pink-700"
                      : "border border-slate-300 bg-white text-pink-700 hover:border-pink-500"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymethod"
                    checked={paymentMethod === "bKash"}
                    onChange={() => setPaymentMethod("bKash")}
                    className="hidden"
                  />{" "}
                  bKash
                </label>
                <label
                  className={`cursor-pointer rounded-lg p-2 text-center ${
                    paymentMethod === "Nagad"
                      ? "border-2 border-orange-500 bg-orange-50 text-orange-600"
                      : "border border-slate-300 bg-white text-orange-600 hover:border-orange-500"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymethod"
                    checked={paymentMethod === "Nagad"}
                    onChange={() => setPaymentMethod("Nagad")}
                    className="hidden"
                  />{" "}
                  Nagad
                </label>
                <label
                  className={`cursor-pointer rounded-lg p-2 text-center ${
                    paymentMethod === "Card / Bank"
                      ? "border-2 border-blue-500 bg-blue-50 text-blue-700"
                      : "border border-slate-300 bg-white text-blue-700 hover:border-blue-500"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymethod"
                    checked={paymentMethod === "Card / Bank"}
                    onChange={() => setPaymentMethod("Card / Bank")}
                    className="hidden"
                  />{" "}
                  Card / Bank
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || cart.length === 0}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-lock" />{" "}
              {submitting ? "প্রসেসিং হচ্ছে..." : "পেমেন্ট সম্পন্ন করুন ও অ্যাক্সেস নিন"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
