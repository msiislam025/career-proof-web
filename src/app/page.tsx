import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import MentorSection from "@/components/MentorSection";
import DigitalStoreSection from "@/components/DigitalStoreSection";
import SoftwareErpSection from "@/components/SoftwareErpSection";
import SocialHubSection from "@/components/SocialHubSection";
import Footer from "@/components/Footer";
import SyllabusModal from "@/components/modals/SyllabusModal";
import SoftwareDemoModal from "@/components/modals/SoftwareDemoModal";
import CartModal from "@/components/modals/CartModal";
import LoginModal from "@/components/modals/LoginModal";
import QuoteModal from "@/components/modals/QuoteModal";
import ToastNotification from "@/components/ToastNotification";
import { prisma } from "@/lib/prisma";
import { mapPrismaCourse } from "@/lib/courseMapper";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [courseRows, productRows] = await Promise.all([
    prisma.course.findMany({
      where: { isPublished: true },
      orderBy: { id: "asc" },
    }),
    prisma.digitalProduct.findMany({
      where: { isPublished: true },
      orderBy: { id: "asc" },
    }),
  ]);

  const courses = courseRows.map(mapPrismaCourse);

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <CoursesSection initialCourses={courses} />
        <MentorSection />
        <DigitalStoreSection initialProducts={productRows} />
        <SoftwareErpSection />
        <SocialHubSection />
      </main>
      <Footer />

      {/* Interactive Modals & Toast */}
      <SyllabusModal />
      <SoftwareDemoModal />
      <CartModal />
      <LoginModal />
      <QuoteModal />
      <ToastNotification />
    </>
  );
}
