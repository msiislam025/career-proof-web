export type CourseCategory = "all" | "ai-video" | "civil" | "career";

export interface Course {
  id: number;
  category: Exclude<CourseCategory, "all">;
  categoryLabel: string;
  badgeColor: string;
  gradient: string;
  icon: string;
  title: string;
  mentor: string;
  lessons: string;
  rating: string;
  students: string;
  price: number;
  oldPrice: number;
  modules: string[];
}

export interface DigitalProduct {
  id: number;
  title: string;
  cartName: string;
  badge: string;
  badgeClasses: string;
  icon: string;
  iconWrapperClasses: string;
  description: string;
  oldPrice: number;
  price: number;
}

export interface CartItem {
  name: string;
  price: number;
  type: "Course" | "Digital Asset";
}

export const courseCategories: { id: CourseCategory; label: string }[] = [
  { id: "all", label: "সব কোর্স (All)" },
  { id: "ai-video", label: "AI & Cloud Video" },
  { id: "civil", label: "Civil & Engineering" },
  { id: "career", label: "Career & Productivity" },
];

export const coursesData: Course[] = [
  {
    id: 1,
    category: "ai-video",
    categoryLabel: "AI & Cloud Video",
    badgeColor: "bg-purple-100 text-purple-700",
    gradient: "from-indigo-900 via-purple-900 to-slate-900",
    icon: "fa-solid fa-robot",
    title: "AI & Prompt Engineering Mastery for Professionals",
    mentor: "রাকিবুল হাসান (AI Specialist)",
    lessons: "28টি প্র্যাকটিক্যাল লেসন",
    rating: "4.9",
    students: "420+",
    price: 1490,
    oldPrice: 2500,
    modules: [
      "মডিউল ১: ChatGPT, Claude এবং Gemini প্রফেশনাল ওয়ার্কফ্লো",
      "মডিউল ২: অফিস অটোমেশন, রিপোর্ট ও প্রেজেন্টেশন তৈরিতে AI",
      "মডিউল ৩: মিডজার্নি ও ইমেজ জেনারেশন মাস্টারি",
      "মডিউল ৪: ফ্রিল্যান্সিং ও লোকাল মার্কেটে AI সার্ভিস সেলিং",
    ],
  },
  {
    id: 2,
    category: "ai-video",
    categoryLabel: "AI & Cloud Video",
    badgeColor: "bg-pink-100 text-pink-700",
    gradient: "from-rose-900 via-slate-900 to-indigo-950",
    icon: "fa-solid fa-cloud-bolt",
    title: "Cloud-Based AI Video Editing & Content Bootcamp",
    mentor: "সাদমান সাকিব (Creative Director)",
    lessons: "32টি লাইভ ও রেকর্ডেড ক্লাস",
    rating: "4.9",
    students: "580+",
    price: 1790,
    oldPrice: 3000,
    modules: [
      "মডিউল ১: ক্লাউড টুলস (Runway, HeyGen, CapCut Cloud) পরিচিতি",
      "মডিউল ২: স্ক্রিপ্ট থেকে অটোমেটেড AI ভয়েসওভার ও অ্যাভাটার ভিডিও",
      "মডিউল ৩: হাই-রিটেনশন ইউটিউব ও ফেসবুক রিলস এডিটিং",
      "মডিউল ৪: ক্লায়েন্ট প্রজেক্ট ও মনিটাইজেশন স্ট্র্যাটেজি",
    ],
  },
  {
    id: 3,
    category: "civil",
    categoryLabel: "Civil & Engineering",
    badgeColor: "bg-emerald-100 text-emerald-700",
    gradient: "from-emerald-900 via-teal-900 to-slate-900",
    icon: "fa-solid fa-helmet-safety",
    title: "Civil Engineering Project Management: Site to Executive",
    mentor: "ইঞ্জিনিয়ার মাহফুজুর রহমান (Sr. Project Engineer)",
    lessons: "36টি ইন্ডাস্ট্রি লেসন",
    rating: "5.0",
    students: "310+",
    price: 2200,
    oldPrice: 3500,
    modules: [
      "মডিউল ১: কনস্ট্রাকশন সাইট ম্যানেজমেন্ট ও কোয়ালিটি কন্ট্রোল (QA/QC)",
      "মডিউল ২: প্র্যাকটিক্যাল BOQ, এস্টিমেশন ও বিলিং প্রসেস",
      "মডিউল ৩: MS Project ও Excel দিয়ে প্রজেক্ট শিডিউলিং",
      "মডিউল ৪: কন্ট্রাক্টর হ্যান্ডলিং ও কর্পোরেট ক্যারিয়ার গ্রোথ",
    ],
  },
  {
    id: 4,
    category: "career",
    categoryLabel: "Career & Productivity",
    badgeColor: "bg-amber-100 text-amber-800",
    gradient: "from-amber-900 via-slate-900 to-slate-950",
    icon: "fa-solid fa-stopwatch",
    title: "Time Management & Productivity Blueprint for Professionals",
    mentor: "Career Proof Core Team",
    lessons: "20টি অ্যাকশনেবল লেসন",
    rating: "4.8",
    students: "650+",
    price: 990,
    oldPrice: 1800,
    modules: [
      "মডিউল ১: কর্মজীবী ও উদ্যোক্তাদের সময় নষ্টের মূল কারণ ও সমাধান",
      "মডিউল ২: ডিপ ওয়ার্ক (Deep Work) ও প্রায়োরিটি ম্যাট্রিক্স সিস্টেম",
      "মডিউল ৩: চাকরির পাশাপাশি নিজের সাইড-বিজনেস দাঁড় করানোর রুটিন",
      "মডিউল ৪: ডিজিটাল প্ল্যানার দিয়ে ৯০ দিনের গোল ট্র্যাকিং",
    ],
  },
  {
    id: 5,
    category: "career",
    categoryLabel: "Career & Productivity",
    badgeColor: "bg-sky-100 text-sky-700",
    gradient: "from-sky-900 via-blue-950 to-slate-900",
    icon: "fa-brands fa-linkedin",
    title: "LinkedIn Career Branding & Global Job Hunting",
    mentor: "নুসরাত জাহান (HR & Talent Consultant)",
    lessons: "18টি প্র্যাকটিক্যাল সেশন",
    rating: "4.9",
    students: "490+",
    price: 1190,
    oldPrice: 2000,
    modules: [
      "মডিউল ১: রিক্রুটারদের চোখে পড়ার মতো LinkedIn প্রোফাইল অপ্টিমাইজেশন",
      "মডিউল ২: নেটওয়ার্কিং ও ডিরেক্ট হেডহান্টারদের মেসেজ করার কৌশল",
      "মডিউল ৩: পার্সোনাল ব্র্যান্ডিং ও কন্টেন্ট স্ট্র্যাটেজি",
      "মডিউল ৪: দেশি ও রিমোট গ্লোবাল জব ইন্টারভিউ প্রস্তুতি",
    ],
  },
  {
    id: 6,
    category: "ai-video",
    categoryLabel: "Video Editing & Media",
    badgeColor: "bg-orange-100 text-orange-700",
    gradient: "from-orange-900 via-slate-900 to-zinc-950",
    icon: "fa-solid fa-film",
    title: "Modern Video Editing & Storytelling Mastery (Premiere & CapCut)",
    mentor: "তানভীর ইসলাম (Senior Video Editor)",
    lessons: "30টি প্রজেক্ট-বেজড ক্লাস",
    rating: "4.8",
    students: "390+",
    price: 1590,
    oldPrice: 2600,
    modules: [
      "মডিউল ১: ভিডিও এডিটিং বেসিক, কালার গ্রেডিং ও সাউন্ড ডিজাইন",
      "মডিউল ২: ইউটিউব ডকুমেন্টারি ও এডুকেশনাল ভিডিও স্টোরিটেলিং",
      "মডিউল ৩: মোশন গ্রাফিক্স ও টেক্সট অ্যানিমেশন",
      "মডিউল ৪: পোর্টফোলিও তৈরি ও এজেন্সি বা ফ্রিল্যান্স ক্লায়েন্ট হান্টিং",
    ],
  },
];

export const digitalProducts: DigitalProduct[] = [
  {
    id: 1,
    title: "Civil Engineering BOQ & Estimation Master Sheet",
    cartName: "Civil Engineering BOQ Excel Toolkit",
    badge: "Excel Toolkit",
    badgeClasses: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: "fa-solid fa-file-excel",
    iconWrapperClasses: "bg-emerald-100 text-emerald-700",
    description:
      "রড, সিমেন্ট, বালি ও কংক্রিট হিসাবের অটোমেটেড এক্সেল ফর্মুলা ও কস্ট এস্টিমেশন টেমপ্লেট।",
    oldPrice: 950,
    price: 490,
  },
  {
    id: 2,
    title: "300+ Viral AI Video & Content Creation Prompts",
    cartName: "300+ Viral AI Video Prompts Pack",
    badge: "AI Prompt Bundle",
    badgeClasses: "bg-purple-50 text-purple-700 border-purple-200",
    icon: "fa-solid fa-wand-magic-sparkles",
    iconWrapperClasses: "bg-purple-100 text-purple-700",
    description:
      "ChatGPT, Midjourney এবং Cloud AI ভিডিও জেনারেটরের জন্য রেডি-টু-কপি প্রম্পট ও স্ক্রিপ্ট প্যাক।",
    oldPrice: 700,
    price: 350,
  },
  {
    id: 3,
    title: "Executive Time & Business Goal Planner",
    cartName: "Executive Time & Goal Planner",
    badge: "Notion + Excel",
    badgeClasses: "bg-amber-50 text-amber-700 border-amber-200",
    icon: "fa-solid fa-clock",
    iconWrapperClasses: "bg-amber-100 text-amber-700",
    description:
      "চাকরিজীবী ও উদ্যোক্তাদের ডেইলি রুটিন, প্রজেক্ট ট্র্যাকিং এবং হ্যাবিট বিল্ডিং ডিজিটাল ড্যাশবোর্ড।",
    oldPrice: 600,
    price: 299,
  },
  {
    id: 4,
    title: "LinkedIn & Corporate CV Mastery Guide (PDF)",
    cartName: "LinkedIn & CV Mastery E-Book",
    badge: "Career E-Book",
    badgeClasses: "bg-sky-50 text-sky-700 border-sky-200",
    icon: "fa-solid fa-book-open",
    iconWrapperClasses: "bg-sky-100 text-sky-700",
    description:
      "ATS-ফ্রেন্ডলি সিভি টেমপ্লেট, ইন্টারভিউ প্রশ্নোত্তর এবং লিংকডইন প্রোফাইল অপ্টিমাইজেশন হ্যান্ডবুক।",
    oldPrice: 500,
    price: 250,
  },
];

export const initialCartItems: CartItem[] = [
  {
    name: "AI & Prompt Engineering Mastery",
    price: 1490,
    type: "Course",
  },
];

