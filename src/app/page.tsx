import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow">
          {/* Hero Section */}
          <section className="mb-20 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-[#1e1b4b] mb-6 leading-tight">
              Peachy Bloom
            </h1>
            <p className="text-lg md:text-xl text-[#1e1b4b]/80 mb-10 max-w-2xl mx-auto">
              Koleksi press on nails cantik dan trendy untuk kamu!
            </p>
            <Link
              href="/koleksi"
              className="inline-block px-10 py-4 bg-[#ec4899] text-white font-bold text-lg rounded-full border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1e1b4b] transition-all"
            >
              Lihat Semua Koleksi
            </Link>
          </section>

          {/* Produk Terbaru */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-[#1e1b4b]">
              Produk Terbaru
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.slice(0, 3).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-[#1e1b4b]">
              Testimonials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Putri",
                  role: "Customer",
                  text: "Kukunya super cantik dan nyaman dipakai! Pengiriman cepat juga. Love it! 💖",
                  avatar: "SP",
                },
                {
                  name: "Jessica Wang",
                  role: "Beauty Enthusiast",
                  text: "Desainnya banyak banget dan harganya worth it! Sudah repeat order 3x!",
                  avatar: "JW",
                },
                {
                  name: "Amelia Chen",
                  role: "Content Creator",
                  text: "Produknya bagus banget buat konten! Warnanya juga sesuai foto. Recommended! ✨",
                  avatar: "AC",
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] p-8 hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1e1b4b] transition-all"
                >
                  <div className="text-[#ec4899] text-4xl mb-6">★★★★★</div>
                  <p className="text-[#1e1b4b]/80 mb-8 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#ec4899] rounded-full border-4 border-[#1e1b4b] flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="text-[#1e1b4b] font-bold">{testimonial.name}</h4>
                      <p className="text-[#1e1b4b]/60 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Event/Promo Section */}
          <section>
            <h2 className="text-3xl font-bold text-center mb-12 text-[#1e1b4b]">
              Event & Promo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Launching New Collection",
                  date: "15 - 30 Juni 2024",
                  desc: "Dapatkan diskon 20% untuk semua produk baru! Jangan sampai kehabisan ya bestie! 🎉",
                  color: "#ec4899",
                },
                {
                  title: "Referral Program",
                  date: "Berlaku selamanya!",
                  desc: "Ajak temenmu belanja dan kamu dapatkan voucher diskon Rp 15.000! 💝",
                  color: "#f59e0b",
                },
              ].map((promo, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] p-8 hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1e1b4b] transition-all"
                >
                  <div
                    className="inline-block px-5 py-2 rounded-xl border-4 border-[#1e1b4b] shadow-[3px_3px_0px_#1e1b4b] mb-6"
                    style={{ backgroundColor: promo.color }}
                  >
                    <span className="text-white font-bold text-sm">{promo.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#1e1b4b] mb-4">{promo.title}</h3>
                  <p className="text-[#1e1b4b]/80 leading-relaxed">{promo.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
