"use client";

import { useState } from "react";
import Link from "next/link";
import { useCareerProof } from "@/context/CareerProofContext";

export default function Header() {
  const { user, logout, cart, openCartModal, openLoginModal, openSoftwareDemo } = useCareerProof();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-emerald-400 shadow-md group-hover:scale-105 transition-transform relative">
              <i className="fa-solid fa-shield-halved text-xl" />
              <i className="fa-solid fa-check text-[10px] text-amber-400 absolute" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-brand-navy en-font">
                  Career<span className="text-emerald-600">Proof</span>
                </span>
                <span className="hidden md:inline-block text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                  BD
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium -mt-1 hidden sm:block">
                Future-Proof Your Career &amp; Business
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-[15px] font-semibold text-slate-700">
            <a href="#home" className="hover:text-emerald-600 transition-colors">
              হোম
            </a>
            <a
              href="#courses"
              className="hover:text-emerald-600 transition-colors flex items-center gap-1"
            >
              কোর্সসমূহ{" "}
              <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full en-font">
                LMS
              </span>
            </a>
            <a href="#digital-store" className="hover:text-emerald-600 transition-colors">
              ডিজিটাল স্টোর
            </a>
            <a
              href="#software-erp"
              className="hover:text-emerald-600 transition-colors flex items-center gap-1"
            >
              সফটওয়্যার ও ERP{" "}
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            </a>
            <a href="#become-mentor" className="hover:text-emerald-600 transition-colors">
              মেন্টর হন
            </a>
          </nav>

          {/* Right Side Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Subdomain Client Portal Button */}
            <button
              type="button"
              onClick={() => openSoftwareDemo("ERP")}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-brand-navy border border-slate-300 transition-all en-font"
              title="Access Cloud ERP/POS Subdomain"
            >
              <i className="fa-solid fa-server text-emerald-600" />
              <span>app.careerproof.com</span>
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCartModal}
              className="relative p-2.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-600 transition-colors"
              aria-label="Shopping Cart"
            >
              <i className="fa-solid fa-cart-shopping text-base" />
              <span
                id="cart-badge"
                className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-900 text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow"
              >
                {cart.length}
              </span>
            </button>

            {/* Auth / Dashboard / Admin Controls */}
            {user ? (
              <div className="flex items-center gap-2">
                {user.role === "ADMIN" ? (
                  <Link
                    href="/admin"
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center gap-1.5 en-font"
                  >
                    <i className="fa-solid fa-gauge-high" />
                    <span>Admin</span>
                  </Link>
                ) : (
                  <Link
                    href="/dashboard"
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-graduation-cap" />
                    <span className="hidden sm:inline">ড্যাশবোর্ড</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  title={`Logout (${user.name})`}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 transition-colors"
                >
                  <i className="fa-solid fa-right-from-bracket text-sm" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openLoginModal}
                className="px-4 py-2 rounded-lg bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold shadow-sm transition-all flex items-center gap-1.5"
              >
                <i className="fa-regular fa-user text-emerald-400" />
                <span>লগইন</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              <i className="fa-solid fa-bars text-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <div
        id="mobile-menu"
        className={`${
          mobileMenuOpen ? "block" : "hidden"
        } lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-2 shadow-lg`}
      >
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="block py-2 px-3 rounded-lg hover:bg-slate-50 font-semibold text-slate-800"
        >
          হোম (Home)
        </a>
        <a
          href="#courses"
          onClick={closeMobileMenu}
          className="block py-2 px-3 rounded-lg hover:bg-slate-50 font-semibold text-slate-800"
        >
          কোর্সসমূহ (Courses Academy)
        </a>
        <a
          href="#digital-store"
          onClick={closeMobileMenu}
          className="block py-2 px-3 rounded-lg hover:bg-slate-50 font-semibold text-slate-800"
        >
          ডিজিটাল স্টোর (Templates &amp; Tools)
        </a>
        <a
          href="#software-erp"
          onClick={closeMobileMenu}
          className="block py-2 px-3 rounded-lg hover:bg-slate-50 font-semibold text-slate-800"
        >
          সফটওয়্যার ও ERP সলিউশন
        </a>
        <a
          href="#become-mentor"
          onClick={closeMobileMenu}
          className="block py-2 px-3 rounded-lg hover:bg-slate-50 font-semibold text-slate-800"
        >
          মেন্টর হিসেবে যোগ দিন (Royalty Program)
        </a>
        {user && (
          <Link
            href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
            onClick={closeMobileMenu}
            className="block py-2 px-3 rounded-lg bg-emerald-50 font-bold text-emerald-700"
          >
            {user.role === "ADMIN" ? "Admin Dashboard" : "My Student Dashboard"}
          </Link>
        )}
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              openSoftwareDemo("ERP");
            }}
            className="w-full py-2.5 px-3 rounded-lg bg-slate-900 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 en-font"
          >
            <i className="fa-solid fa-cloud" /> Client Portal: app.careerproof.com
          </button>
        </div>
      </div>
    </header>
  );
}
