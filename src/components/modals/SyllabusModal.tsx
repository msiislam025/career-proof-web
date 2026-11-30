"use client";

import { useCareerProof } from "@/context/CareerProofContext";

export default function SyllabusModal() {
  const { selectedCourse, closeSyllabus, addToCart, openCartModal } = useCareerProof();

  if (!selectedCourse) return null;

  const handleEnroll = () => {
    const { title, price } = selectedCourse;
    closeSyllabus();
    addToCart(title, price, "Course");
    openCartModal();
  };

  return (
    <div
      id="syllabus-modal"
      onClick={closeSyllabus}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-course-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
      >
        <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <span
              id="modal-course-cat"
              className="text-xs font-bold text-emerald-600 uppercase en-font"
            >
              {selectedCourse.categoryLabel}
            </span>
            <h3 id="modal-course-title" className="text-xl font-bold text-brand-navy">
              {selectedCourse.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeSyllabus}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <span>
              <i className="fa-solid fa-user-tie text-emerald-600 mr-1" /> মেন্টর:{" "}
              <strong id="modal-course-mentor">{selectedCourse.mentor}</strong>
            </span>
            <span>
              <i className="fa-solid fa-video text-amber-500 mr-1" /> লেসন:{" "}
              <strong id="modal-course-lessons">{selectedCourse.lessons}</strong>
            </span>
            <span>
              <i className="fa-solid fa-certificate text-sky-600 mr-1" /> ভেরিফায়েড সার্টিফিকেট
            </span>
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-3">
              কোর্স মডিউল ও সিলেবাস (Curriculum):
            </h4>
            <div id="modal-course-modules" className="space-y-2.5">
              {selectedCourse.modules.map((mod, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 flex items-center justify-between"
                >
                  <span>{mod}</span>
                  <i className="fa-solid fa-circle-play text-emerald-600" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500">কোর্স ফি:</span>
            <div id="modal-course-price" className="text-2xl font-extrabold text-brand-navy en-font">
              ৳{selectedCourse.price.toLocaleString()}
            </div>
          </div>
          <button
            id="modal-enroll-btn"
            type="button"
            onClick={handleEnroll}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all"
          >
            এখনই এনরোল করুন &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

