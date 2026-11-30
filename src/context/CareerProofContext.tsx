"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CartItem, Course, coursesData, initialCartItems } from "@/data/careerProofData";

export type DemoMode = "ERP" | "POS";

interface CareerProofContextValue {
  cart: CartItem[];
  addToCart: (name: string, price: number, type: CartItem["type"]) => void;
  removeFromCart: (index: number) => void;
  completeCheckout: () => void;

  selectedCourse: Course | null;
  openSyllabus: (courseId: number) => void;
  closeSyllabus: () => void;

  isDemoOpen: boolean;
  demoMode: DemoMode;
  openSoftwareDemo: (mode?: DemoMode) => void;
  setDemoMode: (mode: DemoMode) => void;
  closeSoftwareDemo: () => void;

  isCartOpen: boolean;
  openCartModal: () => void;
  closeCartModal: () => void;

  isLoginOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;

  isQuoteOpen: boolean;
  openQuoteModal: () => void;
  closeQuoteModal: () => void;

  toastMessage: string;
  isToastVisible: boolean;
  showToast: (msg: string) => void;
}

const CareerProofContext = createContext<CareerProofContextValue | undefined>(undefined);

export function CareerProofProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(initialCartItems);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoMode, setDemoMode] = useState<DemoMode>("ERP");

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState("Notification");
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setIsToastVisible(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setIsToastVisible(false);
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const addToCart = useCallback(
    (name: string, price: number, type: CartItem["type"]) => {
      setCart((prev) => [...prev, { name, price, type }]);
      showToast(`"${name}" কার্টে যোগ করা হয়েছে!`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const completeCheckout = useCallback(() => {
    if (cart.length === 0) {
      showToast("অনুগ্রহ করে প্রথমে একটি কোর্স বা প্রোডাক্ট কার্টে যোগ করুন।");
      return;
    }
    setCart([]);
    setIsCartOpen(false);
    showToast("পেমেন্ট সফল হয়েছে! আপনার ড্যাশবোর্ডে অ্যাক্সেস চালু হয়ে গেছে।");
  }, [cart.length, showToast]);

  const openSyllabus = useCallback((courseId: number) => {
    const found = coursesData.find((c) => c.id === courseId) ?? null;
    setSelectedCourse(found);
  }, []);

  const closeSyllabus = useCallback(() => setSelectedCourse(null), []);

  const openSoftwareDemo = useCallback((mode: DemoMode = "ERP") => {
    setDemoMode(mode);
    setIsDemoOpen(true);
  }, []);

  const closeSoftwareDemo = useCallback(() => setIsDemoOpen(false), []);

  const openCartModal = useCallback(() => setIsCartOpen(true), []);
  const closeCartModal = useCallback(() => setIsCartOpen(false), []);

  const openLoginModal = useCallback(() => setIsLoginOpen(true), []);
  const closeLoginModal = useCallback(() => setIsLoginOpen(false), []);

  const openQuoteModal = useCallback(() => setIsQuoteOpen(true), []);
  const closeQuoteModal = useCallback(() => setIsQuoteOpen(false), []);

  // Close topmost modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isQuoteOpen) setIsQuoteOpen(false);
      else if (isLoginOpen) setIsLoginOpen(false);
      else if (isCartOpen) setIsCartOpen(false);
      else if (isDemoOpen) setIsDemoOpen(false);
      else if (selectedCourse) setSelectedCourse(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isQuoteOpen, isLoginOpen, isCartOpen, isDemoOpen, selectedCourse]);

  return (
    <CareerProofContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        completeCheckout,
        selectedCourse,
        openSyllabus,
        closeSyllabus,
        isDemoOpen,
        demoMode,
        openSoftwareDemo,
        setDemoMode,
        closeSoftwareDemo,
        isCartOpen,
        openCartModal,
        closeCartModal,
        isLoginOpen,
        openLoginModal,
        closeLoginModal,
        isQuoteOpen,
        openQuoteModal,
        closeQuoteModal,
        toastMessage,
        isToastVisible,
        showToast,
      }}
    >
      {children}
    </CareerProofContext.Provider>
  );
}

export function useCareerProof() {
  const ctx = useContext(CareerProofContext);
  if (!ctx) {
    throw new Error("useCareerProof must be used within a CareerProofProvider");
  }
  return ctx;
}

