"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-[#ec4899] flex flex-col items-center justify-center"
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 20 }}
        animate={{
          scale: [0.5, 1.1, 1],
          opacity: [0, 1],
          y: 0,
        }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className="relative z-10"
      >
        <Image
          src="/asset/peachy-bloom-logo.png"
          alt="Peachy Bloom"
          width={200}
          height={80}
          className="h-20 w-auto"
        />
      </motion.div>

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-6 text-white font-bold text-lg relative z-10"
      >
        Loading...
      </motion.p>
    </motion.div>
  );
}
