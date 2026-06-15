import Link from "next/link";
import PageShell from "@/components/PageShell";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import { BOOKING_URL, WHATSAPP_URL } from "@/lib/constants";

export default function LayananPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="section-spacing text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1e1b4b] mb-6 leading-tight">
          Layanan & Produk
        </h1>
        <p className="section-subheading mb-0">
          Peachy Bloom hadir dengan dua layanan utama — jasa nail art langsung ke rumahmu
          dan koleksi press-on nails siap pakai maupun custom design.
        </p>
      </section>

      {/* Home Service Nail Art */}
      <section className="section-spacing">
        <div className="neo-card p-8 md:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-[#fce7f3] text-[#ec4899] font-bold text-sm rounded-full border-2 border-[#1e1b4b]">
                Layanan Utama
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e1b4b] leading-tight">
                Home Service Nail Art
              </h2>
              <p className="text-[#1e1b4b]/80 text-lg leading-relaxed">
                Nikmati pengalaman nail art profesional tanpa perlu keluar rumah. Tim Peachy
                Bloom akan datang ke lokasimu dengan peralatan lengkap — dari manicure,
                nail art custom, hingga finishing yang rapi dan tahan lama.
              </p>
              <ul className="space-y-3 text-[#1e1b4b]/80">
                {[
                  "Layanan ke rumah / apartemen / kantor",
                  "Desain bebas sesuai keinginanmu",
                  "Bahan berkualitas & higienis",
                  "Cocok untuk acara spesial atau self-care",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-[#ec4899] font-bold mt-0.5">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="neo-btn">
                  Book Appointment
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-outline"
                >
                  Tanya via WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-[#fce7f3] rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[280px]">
              <span className="text-6xl md:text-7xl mb-6">💅</span>
              <h3 className="text-xl font-bold text-[#1e1b4b] mb-3 font-serif">
                Nail Art di Rumahmu
              </h3>
              <p className="text-[#1e1b4b]/70 leading-relaxed max-w-xs">
                Praktis, nyaman, dan cantik — cukup booking, sisanya kami yang urus!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Press-On Nails */}
      <section className="section-spacing">
        <div className="text-center mb-14 md:mb-16">
          <h2 className="section-heading">Press-On Nails</h2>
          <p className="section-subheading mb-0">
            Peachy Bloom menjual press-on nails dengan dua pilihan — beli ready-stock langsung
            dari katalog, atau pesan custom design sesuai keinginanmu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 md:mb-16">
          <div className="neo-card p-8 md:p-10 space-y-4">
            <div className="w-14 h-14 bg-[#ec4899] rounded-2xl border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] flex items-center justify-center text-2xl">
              ✨
            </div>
            <h3 className="text-2xl font-bold text-[#1e1b4b]">Ready Stock</h3>
            <p className="text-[#1e1b4b]/80 leading-relaxed">
              Pilih dari koleksi desain terbaru kami yang siap kirim. Ukuran XS, S, M, dan
              Custom tersedia — tinggal pilih, pesan via WhatsApp, dan tunggu di rumah!
            </p>
            <Link href="/koleksi" className="neo-btn text-sm inline-flex mt-2">
              Lihat Katalog
            </Link>
          </div>

          <div className="neo-card p-8 md:p-10 space-y-4">
            <div className="w-14 h-14 bg-[#f59e0b] rounded-2xl border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] flex items-center justify-center text-2xl">
              🎨
            </div>
            <h3 className="text-2xl font-bold text-[#1e1b4b]">Custom Design</h3>
            <p className="text-[#1e1b4b]/80 leading-relaxed">
              Punya referensi desain sendiri? Kirimkan ide atau fotomu — kami buatkan press-on
              nails khusus sesuai request. Perfect untuk acara spesial atau look yang unik!
            </p>
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Halo Peachy Bloom! Saya ingin pesan Custom Design press-on nails. Bisa info detailnya?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn-outline text-sm inline-flex mt-2"
            >
              Pesan Custom Design
            </a>
          </div>
        </div>

        {/* Featured Products Preview */}
        <div>
          <h3 className="text-2xl font-bold text-[#1e1b4b] text-center mb-10 font-serif">
            Koleksi Populer
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/koleksi" className="neo-btn-outline">
              Lihat Semua Koleksi
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
