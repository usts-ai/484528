import { motion } from "framer-motion";
import { useState } from "react";
import { navItems } from "../data/mockData";

export default function BottomNav() {
  const [active, setActive] = useState("accueil");

  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2"
    >
      <div className="max-w-md mx-auto bg-[#2C1810]/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-[#2C1810]/40 border border-white/10 px-2 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = active === item.id;
            const isCart = item.id === "panier";

            return (
              <motion.button
                key={item.id}
                onClick={() => setActive(item.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-colors duration-300 ${
                  isActive ? "text-[#FF6F00]" : "text-white/50"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-[#FF6F00]/15 rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative text-lg ${isCart ? "text-xl" : ""}`}>
                  {item.icon}
                  {isCart && (
                    <span className="absolute -top-1 -right-2 w-4 h-4 bg-[#E60023] rounded-full text-[8px] text-white font-bold flex items-center justify-center">
                      3
                    </span>
                  )}
                </span>
                <span className="relative text-[9px] font-semibold">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
