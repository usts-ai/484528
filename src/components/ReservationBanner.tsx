import { motion } from "framer-motion";
import { useState } from "react";
import { pickupSlots } from "../data/mockData";

export default function ReservationBanner() {
  const [selected, setSelected] = useState(pickupSlots[1].time);

  return (
    <section className="px-4 mb-8">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl p-5 border border-[#D4A574]/20 shadow-lg shadow-[#2C1810]/5"
      >
        <div className="flex items-start gap-3 mb-4">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4CAF50]/20 to-[#4CAF50]/5 flex items-center justify-center text-2xl"
          >
            🕐
          </motion.div>
          <div>
            <h2 className="text-lg font-bold text-[#2C1810]">Créneau de retrait</h2>
            <p className="text-xs text-[#8B7355]">Choisissez votre heure de passage</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {pickupSlots.map((slot) => (
            <motion.button
              key={slot.time}
              whileHover={slot.available ? { scale: 1.05 } : {}}
              whileTap={slot.available ? { scale: 0.95 } : {}}
              onClick={() => slot.available && setSelected(slot.time)}
              disabled={!slot.available}
              className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                !slot.available
                  ? "bg-gray-100 text-gray-300 cursor-not-allowed line-through"
                  : selected === slot.time
                  ? "bg-[#2C1810] text-white shadow-lg"
                  : "bg-[#FFF8F0] text-[#2C1810] border border-[#D4A574]/30"
              }`}
            >
              {slot.time}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 8px 25px rgba(76,175,80,0.3)" }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-4 py-3.5 rounded-2xl bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white font-bold text-sm shadow-lg shadow-[#4CAF50]/25"
        >
          Confirmer la réservation — {selected}
        </motion.button>
      </motion.div>
    </section>
  );
}
