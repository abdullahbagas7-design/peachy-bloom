"use client";

import { motion } from "framer-motion";

function StarOutline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
    >
      <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 17.8 5.7 21l2.3-7-6-4.6h7.6L12 2z" />
    </svg>
  );
}

function ButterflyOutline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
    >
      <path d="M12 3v18M8 8c-3 0-5 2-5 4s2 4 5 4M16 8c3 0 5 2 5 4s-2 4-5 4M8 12c-2 0-4 1.5-4 3.5S6 19 8 19M16 12c2 0 4 1.5 4 3.5S18 19 16 19" />
    </svg>
  );
}

const ornaments = [
  { type: "star" as const, x: "4%", y: "8%", rotate: -12, delay: 0, size: "w-8 h-8 md:w-10 md:h-10", opacity: 0.18 },
  { type: "butterfly" as const, x: "88%", y: "12%", rotate: 15, delay: 0.3, size: "w-10 h-10 md:w-12 md:h-12", opacity: 0.15 },
  { type: "star" as const, x: "92%", y: "55%", rotate: 20, delay: 0.6, size: "w-6 h-6 md:w-8 md:h-8", opacity: 0.12 },
  { type: "butterfly" as const, x: "6%", y: "48%", rotate: -8, delay: 0.9, size: "w-9 h-9 md:w-11 md:h-11", opacity: 0.14 },
  { type: "star" as const, x: "78%", y: "78%", rotate: -18, delay: 1.2, size: "w-7 h-7 md:w-9 md:h-9", opacity: 0.16 },
  { type: "butterfly" as const, x: "14%", y: "82%", rotate: 10, delay: 1.5, size: "w-8 h-8 md:w-10 md:h-10", opacity: 0.13 },
  { type: "star" as const, x: "50%", y: "92%", rotate: 5, delay: 1.8, size: "w-5 h-5 md:w-7 md:h-7", opacity: 0.1 },
];

export default function Ornaments() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden>
      {ornaments.map((ornament, index) => (
        <motion.div
          key={index}
          className="absolute text-[#ec4899]"
          style={{
            left: ornament.x,
            top: ornament.y,
            opacity: ornament.opacity,
          }}
          initial={{ rotate: ornament.rotate, scale: 0.8 }}
          animate={{
            rotate: [ornament.rotate, ornament.rotate + 8, ornament.rotate],
            y: [0, -8, 0],
            scale: 1,
          }}
          transition={{
            duration: 5 + index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: ornament.delay,
          }}
        >
          {ornament.type === "star" ? (
            <StarOutline className={ornament.size} />
          ) : (
            <ButterflyOutline className={ornament.size} />
          )}
        </motion.div>
      ))}
    </div>
  );
}
