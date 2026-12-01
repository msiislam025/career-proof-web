"use client";

import { DigitalProduct, digitalProducts } from "@/data/careerProofData";
import { useCareerProof } from "@/context/CareerProofContext";

interface DigitalStoreSectionProps {
  initialProducts?: DigitalProduct[];
}

export default function DigitalStoreSection({ initialProducts }: DigitalStoreSectionProps) {
  const { addToCart } = useCareerProof();
  const products = initialProducts && initialProducts.length > 0 ? initialProducts : digitalProducts;

  return (
    <section id="digital-store" className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-600 font-bold text-sm uppercase tracking-wider en-font">
            Instant Downloadable Assets
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy mt-1">
            ডিজিটাল প্রোডাক্ট ও প্রোডাক্টিভিটি স্টোর
          </h2>
          <p className="text-slate-600 mt-2">
            আপনার দৈনন্দিন ইঞ্জিনিয়ারিং, কন্টেন্ট ক্রিয়েশন এবং অফিসের কাজকে ১০ গুণ দ্রুত করতে
            রেডিমেড এক্সেল টুলকিট, AI প্রম্পট ও ই-বুক সংগ্রহ করুন।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-brand-surface border border-slate-200 rounded-2xl p-5 flex flex-col justify-between card-hover"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 ${product.iconWrapperClasses}`}
                >
                  <i className={product.icon} />
                </div>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded border en-font ${product.badgeClasses}`}
                >
                  {product.badge}
                </span>
                <h3 className="text-lg font-bold text-brand-navy mt-2 mb-2">{product.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {product.description}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 line-through en-font">
                    ৳{product.oldPrice}
                  </span>
                  <div className="text-lg font-extrabold text-brand-navy en-font">
                    ৳{product.price}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(product.cartName, product.price, "Digital Asset")}
                  className="px-3.5 py-2 rounded-lg bg-brand-navy hover:bg-emerald-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-download" /> কিনুন
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
