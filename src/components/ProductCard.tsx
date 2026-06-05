import { motion } from "framer-motion";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-md shadow-[#2C1810]/5 border border-[#D4A574]/15"
    >
      <div className="relative h-36 overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-xl bg-[#E60023] text-white text-[10px] font-bold uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        <motion.button
          whileHover={{ scale: 1.15, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-[#FF6F00] text-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Ajouter au panier"
        >
          +
        </motion.button>
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-[#2C1810]/70 backdrop-blur text-white text-[10px] font-medium">
          +{product.points} pts
        </div>
      </div>
      <div className="p-3.5">
        <h3 className="font-bold text-[#2C1810] text-sm leading-tight mb-0.5">{product.name}</h3>
        <p className="text-[11px] text-[#8B7355] mb-2.5 line-clamp-1">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-[#FF6F00]">
            {product.price.toFixed(2).replace(".", ",")} €
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1.5 rounded-xl bg-[#2C1810] text-white text-xs font-semibold"
          >
            Réserver
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
