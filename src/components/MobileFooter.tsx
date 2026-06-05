import { motion } from "framer-motion";

const socialLinks = [
  { id: "instagram", label: "Instagram", emoji: "📸" },
  { id: "facebook", label: "Facebook", emoji: "👥" },
  { id: "tiktok", label: "TikTok", emoji: "🎵" },
];

const footerLinks = [
  "Mentions légales",
  "CGV",
  "Politique de confidentialité",
  "Contact",
];

export default function MobileFooter() {
  return (
    <footer className="px-4 pb-28 pt-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <motion.div
          className="inline-flex items-center gap-2 mb-4"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-2xl">🥖</span>
          <span className="text-lg font-bold text-[#2C1810]">Boulangerie Dorée</span>
        </motion.div>

        <p className="text-xs text-[#8B7355] mb-5 max-w-xs mx-auto leading-relaxed">
          Artisan boulanger depuis 1987. Pain, viennoiseries et pâtisseries faits maison chaque jour.
        </p>

        <div className="flex justify-center gap-3 mb-5">
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.id}
              href="#"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="w-11 h-11 rounded-2xl bg-white border border-[#D4A574]/30 flex items-center justify-center text-lg shadow-sm hover:shadow-md hover:border-[#FF6F00]/40 transition-all duration-300"
              aria-label={link.label}
            >
              {link.emoji}
            </motion.a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-4">
          {footerLinks.map((link) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ color: "#FF6F00", y: -1 }}
              className="text-[11px] text-[#8B7355] font-medium transition-colors duration-300"
            >
              {link}
            </motion.a>
          ))}
        </div>

        <p className="text-[10px] text-[#D4A574]">
          © 2026 Boulangerie Dorée — Tous droits réservés
        </p>
      </motion.div>
    </footer>
  );
}
