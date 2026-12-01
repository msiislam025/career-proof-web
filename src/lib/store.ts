import bcrypt from "bcryptjs";
import { Course, DigitalProduct, coursesData, digitalProducts } from "@/data/careerProofData";

export interface StoredUser {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  passwordHash: string;
  role: "ADMIN" | "STUDENT" | "MENTOR";
  createdAt: string;
}

export interface StoredCourse extends Course {
  isPublished: boolean;
  createdAt: string;
}

export interface StoredProduct extends DigitalProduct {
  isPublished: boolean;
  createdAt: string;
}

export interface StoredOrderItem {
  id: number;
  orderId: number;
  itemName: string;
  itemType: string;
  price: number;
}

export interface StoredOrder {
  id: number;
  orderNumber: string;
  userId: number | null;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  paymentMethod: string;
  totalAmount: number;
  status: "PENDING" | "COMPLETED" | "CANCELLED";
  items: StoredOrderItem[];
  createdAt: string;
}

export interface StoredQuote {
  id: number;
  orgName: string;
  phone: string;
  serviceType: string;
  requirements: string;
  status: "NEW" | "CONTACTED" | "QUOTED" | "CLOSED";
  createdAt: string;
}

export interface StoredMentorApp {
  id: number;
  name: string;
  phone: string;
  expertise: string;
  topic: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}

export interface AppStore {
  users: StoredUser[];
  courses: StoredCourse[];
  products: StoredProduct[];
  orders: StoredOrder[];
  quotes: StoredQuote[];
  mentorApplications: StoredMentorApp[];
  nextIds: {
    user: number;
    course: number;
    product: number;
    order: number;
    orderItem: number;
    quote: number;
    mentor: number;
  };
}

function createInitialStore(): AppStore {
  const now = new Date().toISOString();
  const adminHash = bcrypt.hashSync("admin123", 10);
  const studentHash = bcrypt.hashSync("student123", 10);

  return {
    users: [
      {
        id: 1,
        name: "Career Proof Admin",
        email: "admin@careerproof.com",
        phone: "01700000001",
        passwordHash: adminHash,
        role: "ADMIN",
        createdAt: now,
      },
      {
        id: 2,
        name: "তানজিম আহমেদ",
        email: "student@careerproof.com",
        phone: "01711223344",
        passwordHash: studentHash,
        role: "STUDENT",
        createdAt: now,
      },
    ],
    courses: coursesData.map((c) => ({
      ...c,
      modules: [...c.modules],
      isPublished: true,
      createdAt: now,
    })),
    products: digitalProducts.map((p) => ({
      ...p,
      isPublished: true,
      createdAt: now,
    })),
    orders: [
      {
        id: 1,
        orderNumber: "CP-1001",
        userId: 2,
        customerName: "তানজিম আহমেদ",
        customerPhone: "01711223344",
        customerEmail: "student@careerproof.com",
        paymentMethod: "bKash",
        totalAmount: 1980,
        status: "COMPLETED",
        createdAt: now,
        items: [
          {
            id: 1,
            orderId: 1,
            itemName: "AI & Prompt Engineering Mastery for Professionals",
            itemType: "Course",
            price: 1490,
          },
          {
            id: 2,
            orderId: 1,
            itemName: "Civil Engineering BOQ Excel Toolkit",
            itemType: "Digital Asset",
            price: 490,
          },
        ],
      },
      {
        id: 2,
        orderNumber: "CP-1002",
        userId: null,
        customerName: "নাফিসা ইসলাম",
        customerPhone: "01812345678",
        customerEmail: "nafisa@example.com",
        paymentMethod: "Nagad",
        totalAmount: 1790,
        status: "PENDING",
        createdAt: now,
        items: [
          {
            id: 3,
            orderId: 2,
            itemName: "Cloud-Based AI Video Editing & Content Bootcamp",
            itemType: "Course",
            price: 1790,
          },
        ],
      },
    ],
    quotes: [
      {
        id: 1,
        orgName: "ঢাকা মেট্রো বিল্ডার্স লিমিটেড",
        phone: "01755667788",
        serviceType: "কোম্পানি / কনস্ট্রাকশন ERP",
        requirements: "সাইট ইনভেন্টরি, BOQ ট্র্যাকিং ও ঠিকাদার বিলিং সিস্টেম প্রয়োজন।",
        status: "NEW",
        createdAt: now,
      },
      {
        id: 2,
        orgName: "স্টাইল হাব ফ্যাশন হাউস",
        phone: "01911223355",
        serviceType: "দোকান / শোরুম POS সফটওয়্যার",
        requirements: "৩টি ব্রাঞ্চের জন্য বারকোড ও স্টক অ্যালার্টসহ POS সফটওয়্যার।",
        status: "CONTACTED",
        createdAt: now,
      },
    ],
    mentorApplications: [
      {
        id: 1,
        name: "ইঞ্জিনিয়ার রাশেদুল করিম",
        phone: "01611223344",
        expertise: "Civil Engineering",
        topic: "AutoCAD & ETABS Structural Design Bootcamp",
        status: "PENDING",
        createdAt: now,
      },
    ],
    nextIds: {
      user: 3,
      course: coursesData.length + 1,
      product: digitalProducts.length + 1,
      order: 3,
      orderItem: 4,
      quote: 3,
      mentor: 2,
    },
  };
}

const globalForStore = globalThis as unknown as {
  careerProofStore: AppStore | undefined;
};

export const store: AppStore =
  globalForStore.careerProofStore ?? createInitialStore();

globalForStore.careerProofStore = store;
