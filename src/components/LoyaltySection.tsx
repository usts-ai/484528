import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { loyaltyRewards, userData } from "../data/mockData";

function AnimatedCounter({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
}

function ProgressRing({ progress }: { progress: number }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-32 h-32">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#D4A574"
          strokeOpacity="0.2"
          strokeWidth="8"
        />
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6F00" />
            <stop offset="100%" stopColor="#D4A574" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-[#2C1810]">
          <AnimatedCounter value={userData.points} />
        </span>
        <span className="text-[10px] text-[#8B7355] font-medium">points</span>
      </div>
    </div>
  );
}

export default function LoyaltySection() {
  const progress = (userData.points / userData.nextRewardAt) * 100;
  const remaining = userData.nextRewardAt - userData.points;

  return (
    <section className="px-4 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#2C1810] via-[#3D2314] to-[#2C1810] p-5 shadow-2xl shadow-[#2C1810]/30"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#FF6F00]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#D4A574]/10 rounded-full blur-2xl" />

        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF6F00]/20 text-[#FF6F00] text-xs font-bold mb-2">
                ⭐ Programme fidélité
              </span>
              <h2 className="text-xl font-bold text-white">Membre {userData.tier}</h2>
              <p className="text-white/50 text-xs mt-0.5">Depuis {userData.memberSince}</p>
            </div>
            <ProgressRing progress={progress} />
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-xs text-white/60 mb-1.5">
              <span>Progression</span>
              <span>{remaining} pts avant la prochaine récompense</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                className="h-full rounded-full bg-gradient-to-r from-[#FF6F00] to-[#D4A574]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {loyaltyRewards.map((reward, i) => (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className={`p-3 rounded-2xl border transition-all duration-300 ${
                  reward.unlocked
                    ? "bg-white/10 border-[#4CAF50]/40"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{reward.unlocked ? "✅" : "🔒"}</span>
                  <span className="text-xs font-semibold text-white leading-tight">
                    {reward.title}
                  </span>
                </div>
                <span className="text-[10px] text-white/40">{reward.pointsRequired} pts</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
