import PageShell from "@/components/PageShell";

export default function About() {
  return (
    <PageShell>
      <section className="text-center mb-14 md:mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1e1b4b] mb-6">
          Tentang Peachy Bloom
        </h1>
        <p className="section-subheading mb-0">
          Brand lokal press-on nails dan home service nail art yang percaya cantik
          tidak harus mahal dan ribet.
        </p>
      </section>

      {/* Hero About */}
      <section className="section-spacing">
        <div className="neo-card p-8 md:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="bg-[#fce7f3] rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] h-64 md:h-80 flex items-center justify-center">
              <span className="text-7xl md:text-8xl">🌸</span>
            </div>
            <div className="space-y-6">
              <p className="text-[#1e1b4b] text-lg leading-relaxed">
                Peachy Bloom adalah brand press on nails dan nail art lokal yang berdiri
                sejak 2023. Kami berkomitmen untuk menyediakan kuku palsu berkualitas tinggi
                dengan desain trendy, serta layanan home service nail art yang praktis.
              </p>
              <p className="text-[#1e1b4b]/80 text-lg leading-relaxed">
                Semua produk kami dibuat dengan bahan berkualitas, nyaman dipakai, dan
                tahan lama. Kami percaya bahwa cantik tidak harus mahal dan ribet!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="section-spacing">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <div className="neo-card p-8 md:p-10">
            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-6 flex items-center gap-3">
              <span className="w-12 h-12 bg-[#ec4899] rounded-full border-4 border-[#1e1b4b] shadow-[3px_3px_0px_#1e1b4b] flex items-center justify-center text-white text-xl">
                ✦
              </span>
              Visi Kami
            </h3>
            <p className="text-[#1e1b4b]/80 text-lg leading-relaxed">
              Menjadi brand press on nails dan nail art terpercaya di Indonesia yang
              menyediakan desain kreatif, berkualitas tinggi, dan layanan yang nyaman.
            </p>
          </div>
          <div className="neo-card p-8 md:p-10">
            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-6 flex items-center gap-3">
              <span className="w-12 h-12 bg-[#f59e0b] rounded-full border-4 border-[#1e1b4b] shadow-[3px_3px_0px_#1e1b4b] flex items-center justify-center text-white text-xl">
                ★
              </span>
              Misi Kami
            </h3>
            <ul className="text-[#1e1b4b]/80 text-lg space-y-4">
              {[
                "Memberikan produk berkualitas dengan harga terjangkau.",
                "Selalu update dengan tren fashion terbaru.",
                "Menyediakan layanan home service nail art yang praktis.",
                "Memberikan pelayanan terbaik untuk setiap customer.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-[#ec4899] font-bold mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section>
        <h2 className="section-heading">Perjalanan Kami</h2>
        <p className="section-subheading">Sedikit cerita tentang perjalanan Peachy Bloom.</p>
        <div className="max-w-3xl mx-auto space-y-8">
          {[
            {
              year: "2023",
              title: "Berawal dari Hobi",
              desc: "Peachy Bloom dimulai dari hobi kecil yang berkembang menjadi bisnis.",
            },
            {
              year: "2024",
              title: "Launching Website",
              desc: "Website resmi Peachy Bloom diluncurkan untuk mempermudah akses customer.",
            },
          ].map((item, index) => (
            <div key={index} className="flex gap-5 items-start">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-[#ec4899] rounded-full border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] flex items-center justify-center text-white font-bold text-lg">
                  {item.year}
                </div>
                {index < 1 && <div className="w-1 h-16 bg-[#1e1b4b] mt-4" />}
              </div>
              <div className="neo-card p-6 md:p-8 flex-1">
                <h4 className="text-xl font-bold text-[#1e1b4b] mb-2">{item.title}</h4>
                <p className="text-[#1e1b4b]/80 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
