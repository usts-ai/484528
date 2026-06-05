import { motion } from "framer-motion";

const paymentMethods = [
  { id: "card", label: "Carte bancaire", icon: "💳" },
  { id: "apple", label: "Apple Pay", icon: "🍎" },
  { id: "google", label: "Google Pay", icon: "📱" },
];

export default function PaymentSection() {
  return (
    <section className="px-4 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF6F00]/5 via-[#FFC0CB]/10 to-[#4CAF50]/5" />
        <div className="relative p-5 border border-[#D4A574]/20 rounded-3xl bg-white/60 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-3xl"
            >
              🔒
            </motion.div>
            <div>
              <h2 className="text-lg font-bold text-[#2C1810]">Paiement sécurisé</h2>
              <p className="text-xs text-[#8B7355]">Transactions chiffrées et protégées</p>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            {paymentMethods.map((method, i) => (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3, boxShadow: "0 6px 20px rgba(44,24,16,0.1)" }}
                className="flex-1 flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white border border-[#D4A574]/20 cursor-pointer"
              >
                <span className="text-xl">{method.icon}</span>
                <span className="text-[10px] font-semibold text-[#2C1810] text-center leading-tight">
                  {method.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 text-[10px] text-[#8B7355]">
            <span className="flex items-center gap-1">
              <span className="text-[#4CAF50]">✓</span> SSL 256-bit
            </span>
            <span className="flex items-center gap-1">
              <span className="text-[#4CAF50]">✓</span> 3D Secure
            </span>
            <span className="flex items-center gap-1">
              <span className="text-[#4CAF50]">✓</span> PCI DSS
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
