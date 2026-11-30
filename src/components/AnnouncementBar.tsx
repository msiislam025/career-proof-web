export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
      <span className="inline-flex items-center gap-2 flex-wrap justify-center">
        <span className="bg-amber-400 text-slate-900 font-bold px-2 py-0.5 rounded text-xs uppercase tracking-wider en-font">
          Launch Offer
        </span>
        <span>
          সব টেক ও প্রোডাক্টিভিটি কোর্সে ৩০% ছাড়! কুপন কোড:{" "}
          <strong className="en-font underline">PROOF30</strong>
        </span>
        <a href="#courses" className="underline font-bold hover:text-amber-200 ml-1">
          কোর্স দেখুন &rarr;
        </a>
      </span>
    </div>
  );
}

