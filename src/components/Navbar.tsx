"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP_URL } from "@/lib/constants";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Layanan & Produk", href: "/layanan" },
  { name: "Koleksi", href: "/koleksi" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const linkClass = (href: string) =>
    `font-semibold text-base lg:text-lg transition-colors ${
      isActive(href)
        ? "text-[#ec4899]"
        : "text-[#1e1b4b] hover:text-[#ec4899]"
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-pink-50/90 backdrop-blur-md border-b-4 border-[#1e1b4b]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex-shrink-0 z-50"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/asset/peachy-bloom-logo.png"
              alt="Peachy Bloom Logo"
              width={140}
              height={48}
              className="h-9 sm:h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                {link.name}
              </Link>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn text-sm px-6 py-2.5 whitespace-nowrap"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Tablet: compact links */}
          <div className="hidden md:flex lg:hidden items-center gap-4">
            {navLinks.slice(0, 3).map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                {link.name === "Layanan & Produk" ? "Layanan" : link.name}
              </Link>
            ))}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="font-semibold text-[#1e1b4b] hover:text-[#ec4899] transition-colors"
              aria-label="Buka menu"
            >
              Menu
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-12 h-12 bg-[#ec4899] rounded-xl border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] flex flex-col items-center justify-center gap-1 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#1e1b4b] transition-all z-50"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
          >
            <span
              className={`w-6 h-0.5 bg-white rounded-full transition-all ${
                isMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white rounded-full transition-all ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white rounded-full transition-all ${
                isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#1e1b4b]/40 z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#fdf2f8] z-50 lg:hidden border-l-4 border-[#1e1b4b] shadow-[-8px_0_0_#1e1b4b] flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b-4 border-[#1e1b4b]">
                <span className="font-serif font-bold text-xl text-[#1e1b4b]">Menu</span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 bg-[#ec4899] rounded-lg border-4 border-[#1e1b4b] text-white font-bold"
                  aria-label="Tutup menu"
                >
                  ✕
                </button>
              </div>
              <div className="flex flex-col gap-2 p-6 flex-grow">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-4 rounded-xl border-4 font-bold text-lg transition-all ${
                      isActive(link.href)
                        ? "bg-[#ec4899] text-white border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b]"
                        : "bg-white text-[#1e1b4b] border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] hover:translate-x-0.5 hover:translate-y-0.5"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="p-6 border-t-4 border-[#1e1b4b]">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="neo-btn w-full text-center"
                >
                  Pesan Sekarang
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
