"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Koleksi", href: "/koleksi" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-pink-50/95 backdrop-blur-sm border-b-4 border-[#1e1b4b]">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50">
          <Image
            src="/asset/peachy-bloom-logo.png"
            alt="Peachy Bloom Logo"
            width={120}
            height={40}
            className="h-10 w-auto"
            loading="eager"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#1e1b4b] font-bold text-lg hover:text-[#ec4899] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-[#ec4899] text-white font-bold rounded-full border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1e1b4b] transition-all"
          >
            Pesan Sekarang
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden w-14 h-14 bg-[#ec4899] rounded-xl border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] flex flex-col items-center justify-center gap-1 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1e1b4b] transition-all z-50"
        >
          <span
            className={`w-8 h-1 bg-white rounded-full transition-all ${
              isMenuOpen ? "rotate-45 translate-y-2.5" : ""
            }`}
          ></span>
          <span
            className={`w-8 h-1 bg-white rounded-full transition-all ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`w-8 h-1 bg-white rounded-full transition-all ${
              isMenuOpen ? "-rotate-45 -translate-y-2.5" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Side Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-[#ec4899] pt-24 px-8 md:hidden z-40 border-l-4 border-[#1e1b4b]"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white font-bold text-3xl hover:text-[#1e1b4b] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="mt-8 px-8 py-4 bg-white text-[#1e1b4b] font-bold text-xl rounded-full border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1e1b4b] transition-all text-center"
              >
                Pesan Sekarang
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
