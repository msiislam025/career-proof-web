"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CartItem, Course, coursesData, initialCartItems } from "@/data/careerProofData";

export type DemoMode = "ERP" | "POS";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
}

export interface CheckoutPayload {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  paymentMethod: string;
}

interface CareerProofContextValue {
  user: AuthUser | null;
  isAuthLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  logout: () => Promise<void>;

  courses: Course[];
  setCourses: (courses: Course[]) => void;

  cart: CartItem[];
  addToCart: (name: string, price: number, type: CartItem["type"]) => void;
  removeFromCart: (index: number) => void;
  completeCheckout: (payload: CheckoutPayload) => Promise<{ ok: boolean; error?: string; orderNumber?: string }>;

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

const CART_STORAGE_KEY = "career_proof_cart_v1";

export function CareerProofProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>(coursesData);
  const [cart, setCart] = useState<CartItem[]>(initialCartItems);
  const [cartHydrated, setCartHydrated] = useState(false);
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

  // Load current user session
  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => {
        if (active) {
          setUser(data.user ?? null);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsAuthLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Hydrate cart from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setCartHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!cartHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart, cartHydrated]);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    showToast("সফলভাবে লগআউট হয়েছে।");
  }, [showToast]);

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

  const completeCheckout = useCallback(
    async (payload: CheckoutPayload) => {
      if (cart.length === 0) {
        showToast("অনুগ্রহ করে প্রথমে একটি কোর্স বা প্রোডাক্ট কার্টে যোগ করুন।");
        return { ok: false, error: "কার্ট খালি।" };
      }

      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            items: cart,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || "অর্ডার সম্পন্ন হয়নি।" };
        }

        setCart([]);
        setIsCartOpen(false);
        showToast(`অর্ডার (${data.order.orderNumber}) সফল হয়েছে! ড্যাশবোর্ডে অ্যাক্সেস চালু হয়েছে।`);
        return { ok: true, orderNumber: data.order.orderNumber };
      } catch {
        return { ok: false, error: "সার্ভারের সাথে সংযোগ করা যায়নি।" };
      }
    },
    [cart, showToast]
  );

  const openSyllabus = useCallback(
    (courseId: number) => {
      const found =
        courses.find((c) => c.id === courseId) ??
        coursesData.find((c) => c.id === courseId) ??
        null;
      setSelectedCourse(found);
    },
    [courses]
  );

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
        user,
        isAuthLoading,
        setUser,
        logout,
        courses,
        setCourses,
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
