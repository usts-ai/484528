import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { heroSlides } from "../data/mockData";

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section className="px-4 mb-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative h-52 sm:h-64 rounded-3xl overflow-hidden shadow-2xl shadow-[#2C1810]/15"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <motion.img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/40 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 p-5 flex flex-col justify-end">
          <motion.span
            key={`badge-${slide.id}`}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="inline-flex self-start px-3 py-1 rounded-full bg-[#FF6F00] text-white text-xs font-semibold mb-2"
          >
            Offre du jour
          </motion.span>
          <motion.h2
            key={`title-${slide.id}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-1"
          >
            {slide.title}
          </motion.h2>
          <motion.p
            key={`sub-${slide.id}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-sm mb-4"
          >
            {slide.subtitle}
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(255,111,0,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="self-start px-5 py-2.5 rounded-2xl bg-white text-[#2C1810] text-sm font-bold shadow-lg"
          >
            {slide.cta}
          </motion.button>
        </div>

        <div className="absolute top-4 right-4 flex gap-1.5">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-white" : "w-1.5 bg-white/40"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
