import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { coursesData, digitalProducts } from "../src/data/careerProofData";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Career Proof database...");

  // 1. Seed Users (Admin + Demo Student)
  const adminPasswordHash = await bcrypt.hash("admin123", 10);
  const studentPasswordHash = await bcrypt.hash("student123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@careerproof.com" },
    update: {},
    create: {
      name: "Career Proof Admin",
      email: "admin@careerproof.com",
      phone: "01700000001",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@careerproof.com" },
    update: {},
    create: {
      name: "তানজিম আহমেদ",
      email: "student@careerproof.com",
      phone: "01711223344",
      passwordHash: studentPasswordHash,
      role: "STUDENT",
    },
  });

  // 2. Seed Courses (only if empty)
  const existingCourses = await prisma.course.count();
  if (existingCourses === 0) {
    for (const c of coursesData) {
      await prisma.course.create({
        data: {
          category: c.category,
          categoryLabel: c.categoryLabel,
          badgeColor: c.badgeColor,
          gradient: c.gradient,
          icon: c.icon,
          title: c.title,
          mentor: c.mentor,
          lessons: c.lessons,
          rating: c.rating,
          students: c.students,
          price: c.price,
          oldPrice: c.oldPrice,
          modules: JSON.stringify(c.modules),
          isPublished: true,
        },
      });
    }
    console.log(`Seeded ${coursesData.length} courses.`);
  }

  // 3. Seed Digital Products (only if empty)
  const existingProducts = await prisma.digitalProduct.count();
  if (existingProducts === 0) {
    for (const p of digitalProducts) {
      await prisma.digitalProduct.create({
        data: {
          title: p.title,
          cartName: p.cartName,
          badge: p.badge,
          badgeClasses: p.badgeClasses,
          icon: p.icon,
          iconWrapperClasses: p.iconWrapperClasses,
          description: p.description,
          oldPrice: p.oldPrice,
          price: p.price,
          isPublished: true,
        },
      });
    }
    console.log(`Seeded ${digitalProducts.length} digital products.`);
  }

  // 4. Seed Sample Orders
  const existingOrders = await prisma.order.count();
  if (existingOrders === 0) {
    await prisma.order.create({
      data: {
        orderNumber: "CP-1001",
        userId: student.id,
        customerName: student.name,
        customerPhone: student.phone ?? "01711223344",
        customerEmail: student.email,
        paymentMethod: "bKash",
        totalAmount: 1980,
        status: "COMPLETED",
        items: {
          create: [
            {
              itemName: "AI & Prompt Engineering Mastery for Professionals",
              itemType: "Course",
              price: 1490,
            },
            {
              itemName: "Civil Engineering BOQ Excel Toolkit",
              itemType: "Digital Asset",
              price: 490,
            },
          ],
        },
      },
    });

    await prisma.order.create({
      data: {
        orderNumber: "CP-1002",
        customerName: "নাফিসা ইসলাম",
        customerPhone: "01812345678",
        customerEmail: "nafisa@example.com",
        paymentMethod: "Nagad",
        totalAmount: 1790,
        status: "PENDING",
        items: {
          create: [
            {
              itemName: "Cloud-Based AI Video Editing & Content Bootcamp",
              itemType: "Course",
              price: 1790,
            },
          ],
        },
      },
    });
    console.log("Seeded sample orders.");
  }

  // 5. Seed Sample Quote Requests
  const existingQuotes = await prisma.quoteRequest.count();
  if (existingQuotes === 0) {
    await prisma.quoteRequest.createMany({
      data: [
        {
          orgName: "ঢাকা মেট্রো বিল্ডার্স লিমিটেড",
          phone: "01755667788",
          serviceType: "কোম্পানি / কনস্ট্রাকশন ERP",
          requirements: "সাইট ইনভেন্টরি, BOQ ট্র্যাকিং ও ঠিকাদার বিলিং সিস্টেম প্রয়োজন।",
          status: "NEW",
        },
        {
          orgName: "স্টাইল হাব ফ্যাশন হাউস",
          phone: "01911223355",
          serviceType: "দোকান / শোরুম POS সফটওয়্যার",
          requirements: "৩টি ব্রাঞ্চের জন্য বারকোড ও স্টক অ্যালার্টসহ POS সফটওয়্যার।",
          status: "CONTACTED",
        },
      ],
    });
    console.log("Seeded sample quote requests.");
  }

  // 6. Seed Sample Mentor Application
  const existingMentors = await prisma.mentorApplication.count();
  if (existingMentors === 0) {
    await prisma.mentorApplication.create({
      data: {
        name: "ইঞ্জিনিয়ার রাশেদুল করিম",
        phone: "01611223344",
        expertise: "Civil Engineering",
        topic: "AutoCAD & ETABS Structural Design Bootcamp",
        status: "PENDING",
      },
    });
    console.log("Seeded sample mentor application.");
  }

  console.log("Seed complete! Admin:", admin.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
