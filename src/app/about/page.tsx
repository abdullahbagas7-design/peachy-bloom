import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-14 text-[#1e1b4b]">
            Tentang Peachy Bloom
          </h1>

          {/* Hero About */}
          <section className="mb-20">
            <div className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[8px_8px_0px_#1e1b4b] p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="bg-[#ec4899] rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] h-64 md:h-80 flex items-center justify-center">
                  <span className="text-white text-7xl md:text-8xl">🌸</span>
                </div>
                <div className="space-y-6">
                  <p className="text-[#1e1b4b] text-lg leading-relaxed">
                    Peachy Bloom adalah brand press on nails lokal yang berdiri sejak 2023. Kami
                    berkomitmen untuk menyediakan kuku palsu berkualitas tinggi dengan desain
                    yang trendy dan affordable untuk semua kalangan.
                  </p>
                  <p className="text-[#1e1b4b]/80 text-lg leading-relaxed">
                    Semua produk kami dibuat dengan bahan berkualitas, nyaman dipakai, dan
                    tahan lama. Kami percaya bahwa cantik tidak harus mahal dan ribet! ✨
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Visi & Misi */}
          <section className="mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] p-8">
                <h3 className="text-2xl font-bold text-[#1e1b4b] mb-6 flex items-center gap-3">
                  <span className="w-12 h-12 bg-[#ec4899] rounded-full border-4 border-[#1e1b4b] shadow-[3px_3px_0px_#1e1b4b] flex items-center justify-center text-white text-2xl">
                    ✦
                  </span>
                  Visi Kami
                </h3>
                <p className="text-[#1e1b4b]/80 text-lg leading-relaxed">
                  Menjadi brand press on nails terpercaya dan terpopuler di Indonesia yang
                  menyediakan desain kuku palsu yang kreatif dan berkualitas tinggi.
                </p>
              </div>
              <div className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] p-8">
                <h3 className="text-2xl font-bold text-[#1e1b4b] mb-6 flex items-center gap-3">
                  <span className="w-12 h-12 bg-[#f59e0b] rounded-full border-4 border-[#1e1b4b] shadow-[3px_3px_0px_#1e1b4b] flex items-center justify-center text-white text-2xl">
                    ★
                  </span>
                  Misi Kami
                </h3>
                <ul className="text-[#1e1b4b]/80 text-lg space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[#ec4899] font-bold mt-1 text-xl">•</span>
                    Memberikan produk berkualitas dengan harga terjangkau.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#ec4899] font-bold mt-1 text-xl">•</span>
                    Selalu update dengan tren fashion terbaru.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#ec4899] font-bold mt-1 text-xl">•</span>
                    Memberikan pelayanan yang terbaik untuk customer.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section>
            <h2 className="text-3xl font-bold text-center mb-12 text-[#1e1b4b]">
              Perjalanan Kami
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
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
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#ec4899] rounded-full border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] flex items-center justify-center text-white font-bold text-xl">
                      {item.year}
                    </div>
                    {index < 1 && <div className="w-1 h-16 bg-[#1e1b4b] mt-4"></div>}
                  </div>
                  <div className="bg-white rounded-2xl border-4 border-[#1e1b4b] shadow-[6px_6px_0px_#1e1b4b] p-6 flex-1">
                    <h4 className="text-xl font-bold text-[#1e1b4b] mb-2">
                      {item.title}
                    </h4>
                    <p className="text-[#1e1b4b]/80 leading-relaxed">{item.desc}</p>
                  </div>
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
