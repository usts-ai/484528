import { motion } from "framer-motion";

interface MobileHeaderProps {
  firstName: string;
  points: number;
  scrolled: boolean;
}

export default function MobileHeader({ firstName, points, scrolled }: MobileHeaderProps) {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 px-4 pt-4 pb-3 transition-all duration-500 ${
        scrolled
          ? "bg-[#FFF8F0]/90 backdrop-blur-xl shadow-lg shadow-[#2C1810]/5"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6F00] to-[#D4A574] flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-[#FF6F00]/30">
              {firstName.charAt(0)}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#4CAF50] rounded-full border-2 border-[#FFF8F0]" />
          </div>
          <div>
            <p className="text-xs text-[#8B7355] font-medium">Bonjour,</p>
            <h1 className="text-lg font-bold text-[#2C1810] leading-tight">{firstName} 👋</h1>
          </div>
        </motion.div>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FF6F00]/10 to-[#D4A574]/20 border border-[#FF6F00]/20"
          >
            <span className="text-sm">⭐</span>
            <span className="text-sm font-bold text-[#FF6F00]">{points}</span>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.92 }}
            className="relative w-10 h-10 rounded-2xl bg-white/80 border border-[#D4A574]/30 flex items-center justify-center shadow-sm"
            aria-label="Notifications"
          >
            <span className="text-lg">🔔</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E60023] rounded-full animate-pulse" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
