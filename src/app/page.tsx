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

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <CoursesSection />
        <MentorSection />
        <DigitalStoreSection />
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

