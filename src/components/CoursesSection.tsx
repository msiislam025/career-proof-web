"use client";

import { useEffect, useState } from "react";
import { Course, CourseCategory, courseCategories, coursesData } from "@/data/careerProofData";
import { useCareerProof } from "@/context/CareerProofContext";

interface CoursesSectionProps {
  initialCourses?: Course[];
}

export default function CoursesSection({ initialCourses }: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>("all");
  const { openSyllabus, addToCart, setCourses } = useCareerProof();

  const courses = initialCourses && initialCourses.length > 0 ? initialCourses : coursesData;

  useEffect(() => {
    if (initialCourses && initialCourses.length > 0) {
      setCourses(initialCourses);
    }
  }, [initialCourses, setCourses]);

  const filteredCourses =
    activeCategory === "all"
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <section id="courses" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-emerald-600 font-bold text-sm uppercase tracking-wider en-font">
            Career Proof Academy
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy mt-1">
            জনপ্রিয় ক্যারিয়ার ও টেক কোর্সসমূহ
          </h2>
          <p className="text-slate-600 mt-2 max-w-2xl">
            বাস্তব প্রজেক্ট এবং অভিজ্ঞ মেন্টরদের গাইডলাইনে নিজেকে আধুনিক চাকরির বাজার ও
            ফ্রিল্যান্সিংয়ের জন্য প্রস্তুত করুন।
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div id="course-filters" className="flex flex-wrap gap-2">
          {courseCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`filter-btn px-4 py-2 rounded-xl text-sm transition-all ${
                  isActive
                    ? "active font-bold bg-brand-navy text-white shadow-sm"
                    : "font-semibold bg-white text-slate-700 border border-slate-200 hover:border-emerald-500"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Courses Grid */}
      <div id="courses-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between card-hover"
          >
            <div>
              {/* Thumbnail Graphic */}
              <div
                className={`h-44 bg-gradient-to-br ${course.gradient} p-6 relative flex flex-col justify-between text-white`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm en-font">
                    {course.categoryLabel}
                  </span>
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1 en-font">
                    <i className="fa-solid fa-star" /> {course.rating} ({course.students})
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center text-2xl text-emerald-300">
                    <i className={course.icon} />
                  </div>
                  <div className="text-xs text-slate-300 font-medium">{course.lessons}</div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-brand-navy leading-snug mb-2 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-4">
                  <i className="fa-solid fa-chalkboard-user text-emerald-600" />
                  <span>{course.mentor}</span>
                </p>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-5 pb-5 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xs text-slate-400 line-through en-font">
                    ৳{course.oldPrice.toLocaleString()}
                  </span>
                  <div className="text-xl font-extrabold text-brand-navy en-font">
                    ৳{course.price.toLocaleString()}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openSyllabus(course.id)}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-lg transition-colors"
                >
                  সিলেবাস দেখুন
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(course.title, course.price, "Course")}
                className="w-full py-2.5 rounded-xl bg-brand-navy hover:bg-emerald-600 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-cart-plus" /> কোর্সে এনরোল করুন
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
