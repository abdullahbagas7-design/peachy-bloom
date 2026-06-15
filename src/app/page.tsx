import PageShell from "@/components/PageShell";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import Link from "next/link";

export default function Home() {
  return (
    <PageShell>
      {/* Hero Section */}
      <section className="section-spacing text-center py-8 md:py-12">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#1e1b4b] mb-6 leading-tight">
          Peachy Bloom
        </h1>
        <p className="text-lg md:text-xl text-[#1e1b4b]/75 mb-10 max-w-2xl mx-auto leading-relaxed">
          Press on nails cantik, custom design, dan jasa home service nail art —
          semua dalam satu tempat untuk kamu yang ingin tampil stunning!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/layanan" className="neo-btn">
            Layanan & Produk
          </Link>
          <Link href="/koleksi" className="neo-btn-outline">
            Lihat Koleksi
          </Link>
        </div>
      </section>

      {/* Produk Terbaru */}
      <section className="section-spacing">
        <h2 className="section-heading">Produk Terbaru</h2>
        <p className="section-subheading">
          Temukan desain press-on nails terbaru dari koleksi Peachy Bloom.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-spacing">
        <h2 className="section-heading">Testimonials</h2>
        <p className="section-subheading">
          Apa kata pelanggan kami tentang Peachy Bloom.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {[
            {
              name: "Sarah Putri",
              role: "Customer",
              text: "Kukunya super cantik dan nyaman dipakai! Pengiriman cepat juga. Love it!",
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
              text: "Produknya bagus banget buat konten! Warnanya juga sesuai foto. Recommended!",
              avatar: "AC",
            },
          ].map((testimonial, index) => (
            <div key={index} className="neo-card p-8 md:p-10">
              <div className="text-[#ec4899] text-2xl mb-6 tracking-wider">★★★★★</div>
              <p className="text-[#1e1b4b]/80 mb-8 leading-relaxed italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#ec4899] rounded-full border-4 border-[#1e1b4b] flex items-center justify-center text-white font-bold text-sm">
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
        <h2 className="section-heading">Event & Promo</h2>
        <p className="section-subheading">
          Penawaran spesial yang sedang berlangsung.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {[
            {
              title: "Launching New Collection",
              date: "15 - 30 Juni 2024",
              desc: "Dapatkan diskon 20% untuk semua produk baru! Jangan sampai kehabisan ya bestie!",
              color: "#ec4899",
            },
            {
              title: "Referral Program",
              date: "Berlaku selamanya!",
              desc: "Ajak temenmu belanja dan kamu dapatkan voucher diskon Rp 15.000!",
              color: "#f59e0b",
            },
          ].map((promo, index) => (
            <div key={index} className="neo-card p-8 md:p-10">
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
    </PageShell>
  );
}
