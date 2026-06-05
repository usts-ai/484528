import { motion } from "framer-motion";
import { products } from "../data/mockData";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return (
    <section className="px-4 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-[#2C1810]">Nos incontournables</h2>
          <p className="text-xs text-[#8B7355]">Réservez pour un retrait en boutique</p>
        </div>
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-2xl"
        >
          🔥
        </motion.div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
