import { motion } from "framer-motion";
import { useState } from "react";
import { categories } from "../data/mockData";

export default function CategoryPills() {
  const [active, setActive] = useState(categories[0].id);

  return (
    <section className="mb-6">
      <div className="px-4 mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#2C1810]">Catégories</h2>
        <motion.span
          whileHover={{ x: 3 }}
          className="text-sm text-[#FF6F00] font-semibold cursor-pointer"
        >
          Tout voir →
        </motion.span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActive(cat.id)}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
              active === cat.id
                ? "bg-gradient-to-r from-[#FF6F00] to-[#D4A574] text-white shadow-lg shadow-[#FF6F00]/25"
                : "bg-white text-[#2C1810] border border-[#D4A574]/30"
            }`}
          >
            <span className="text-base">{cat.emoji}</span>
            {cat.label}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
