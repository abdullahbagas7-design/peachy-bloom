"use client";

import { motion } from "framer-motion";

export default function Ornaments() {
  const ornaments = [
    { x: "5%", y: "10%", rotate: 0, delay: 0, emoji: "★", color: "#ec4899" },
    { x: "85%", y: "15%", rotate: 20, delay: 0.2, emoji: "✦", color: "#f59e0b" },
    { x: "90%", y: "60%", rotate: -15, delay: 0.4, emoji: "★", color: "#ec4899" },
    { x: "10%", y: "50%", rotate: 10, delay: 0.6, emoji: "♥", color: "#ec4899" },
    { x: "75%", y: "45%", rotate: 0, delay: 0.8, emoji: "✿", color: "#f59e0b" },
    { x: "15%", y: "80%", rotate: 30, delay: 1, emoji: "★", color: "#ec4899" },
    { x: "80%", y: "85%", rotate: -20, delay: 1.2, emoji: "✧", color: "#f59e0b" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {ornaments.map((ornament, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: ornament.x,
            top: ornament.y,
            color: ornament.color,
          }}
          initial={{
            rotate: ornament.rotate,
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            rotate: [ornament.rotate, ornament.rotate + 10, ornament.rotate],
            opacity: 1,
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: ornament.delay,
          }}
        >
          <span className="text-4xl md:text-5xl">{ornament.emoji}</span>
        </motion.div>
      ))}
    </div>
  );
}