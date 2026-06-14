"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import products from "@/data/products.json";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!product) {
    return (
      <PageTransition>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex-grow">
            <h1 className="text-4xl font-bold mb-6">Produk tidak ditemukan</h1>
            <Link href="/" className="text-[#ec4899] underline text-lg">
              Kembali ke Beranda
            </Link>
          </main>
          <Footer />
        </div>
      </PageTransition>
    );
  }

  const handleOrder = () => {
    if (!selectedSize) {
      alert("Silakan pilih ukuran terlebih dahulu!");
      return;
    }

    const message = `Halo Peachy Bloom! Saya ingin memesan:\n\nProduk: ${product.name}\nUkuran: ${selectedSize}\nHarga: Rp ${product.price.toLocaleString("id-ID")}\n\nTerima kasih!`;
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;
    window.open(waUrl, "_blank");
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow">
          <Link href="/" className="inline-flex items-center gap-2 mb-10 text-[#1e1b4b] font-semibold hover:text-[#ec4899] transition-colors text-lg">
            ← Kembali
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Gambar Produk (Kiri) */}
            <div className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[8px_8px_0px_#1e1b4b] overflow-hidden">
              <div className="relative h-96 md:h-[450px] lg:h-[500px] w-full">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Detail Produk (Kanan) */}
            <div className="space-y-10">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e1b4b] mb-4">
                  {product.name}
                </h1>
                <p className="text-[#ec4899] font-bold text-3xl md:text-4xl mb-6">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
                <p className="text-[#1e1b4b]/80 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Size Picker */}
              <div>
                <h3 className="text-xl font-bold text-[#1e1b4b] mb-6">Pilih Ukuran</h3>
                <div className="flex flex-wrap gap-4">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-10 py-4 rounded-xl border-4 font-bold text-lg transition-all ${
                        selectedSize === size
                          ? "bg-[#ec4899] text-white border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] translate-x-1 translate-y-1 shadow-[2px_2px_0px_#1e1b4b]"
                          : "bg-white text-[#1e1b4b] border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1e1b4b]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tombol Pesan */}
              <button
                onClick={handleOrder}
                className="w-full py-5 bg-[#ec4899] text-white font-bold text-xl rounded-xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1e1b4b] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedSize}
              >
                Pesan via WhatsApp
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
