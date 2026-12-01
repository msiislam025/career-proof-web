import type { Course as PrismaCourse } from "@prisma/client";
import type { Course, CourseCategory } from "@/data/careerProofData";

export function mapPrismaCourse(row: PrismaCourse): Course & { isPublished: boolean } {
  let parsedModules: string[] = [];
  try {
    const val = JSON.parse(row.modules);
    if (Array.isArray(val)) {
      parsedModules = val.map((m) => String(m));
    }
  } catch {
    parsedModules = [];
  }

  return {
    id: row.id,
    category: row.category as Exclude<CourseCategory, "all">,
    categoryLabel: row.categoryLabel,
    badgeColor: row.badgeColor,
    gradient: row.gradient,
    icon: row.icon,
    title: row.title,
    mentor: row.mentor,
    lessons: row.lessons,
    rating: row.rating,
    students: row.students,
    price: row.price,
    oldPrice: row.oldPrice,
    modules: parsedModules,
    isPublished: row.isPublished,
  };
}
