import PageShell from "@/components/PageShell";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";

export default function Koleksi() {
  return (
    <PageShell>
      <section className="text-center mb-14 md:mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1e1b4b] mb-6">
          Semua Koleksi
        </h1>
        <p className="section-subheading mb-0">
          Temukan desain press on nails favoritmu — ready stock siap kirim atau custom
          design sesuai request.
        </p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </PageShell>
  );
}
