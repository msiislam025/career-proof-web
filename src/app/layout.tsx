import type { Metadata } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { CareerProofProvider } from "@/context/CareerProofContext";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Career Proof (ক্যারিয়ার প্রুফ) | Future-Proof Your Career & Business",
  description:
    "দেশের সেরা মেন্টরদের প্র্যাকটিক্যাল কোর্স, রেডিমেড ডিজিটাল টুলকিট এবং আপনার ব্যবসার জন্য কাস্টম ERP ও POS সফটওয়্যার—সবকিছু এখন এক প্ল্যাটফর্মে।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`scroll-smooth ${hindSiliguri.variable} ${plusJakartaSans.variable}`}
    >
      <body className="antialiased selection:bg-emerald-500 selection:text-white">
        <CareerProofProvider>{children}</CareerProofProvider>
      </body>
    </html>
  );
}

