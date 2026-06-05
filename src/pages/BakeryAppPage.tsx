import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import BottomNav from "../components/BottomNav";
import CategoryPills from "../components/CategoryPills";
import HeroSection from "../components/HeroSection";
import LoyaltySection from "../components/LoyaltySection";
import MobileFooter from "../components/MobileFooter";
import MobileHeader from "../components/MobileHeader";
import PaymentSection from "../components/PaymentSection";
import ProductGrid from "../components/ProductGrid";
import ReservationBanner from "../components/ReservationBanner";
import { userData } from "../data/mockData";

export default function BakeryAppPage() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 150]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF8F0] overflow-x-hidden">
      <motion.div
        style={{ y: bgY }}
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#FF6F00]/8 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-20 w-60 h-60 bg-[#D4A574]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-[#FFC0CB]/10 rounded-full blur-2xl" />
      </motion.div>

      <div className="relative max-w-md mx-auto min-h-screen">
        <MobileHeader
          firstName={userData.firstName}
          points={userData.points}
          scrolled={scrolled}
        />

        <main>
          <HeroSection />
          <CategoryPills />
          <LoyaltySection />
          <ProductGrid />
          <ReservationBanner />
          <PaymentSection />
          <MobileFooter />
        </main>

        <BottomNav />
      </div>

    </div>
  );
}
