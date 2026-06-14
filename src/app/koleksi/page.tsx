import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";

export default function Koleksi() {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-[#1e1b4b]">
            Semua Koleksi
          </h1>
          <p className="text-center mb-14 text-[#1e1b4b]/80 text-lg max-w-2xl mx-auto">
            Temukan desain press on nails favoritmu!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
