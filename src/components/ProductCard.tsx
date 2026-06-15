import Image from "next/image";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  sizes: string[];
  imageUrl: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="neo-card overflow-hidden flex flex-col">
      <div className="relative h-64 w-full">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-[#1e1b4b] mb-2">{product.name}</h3>
        <p className="text-[#ec4899] font-bold text-2xl mb-4">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <p className="text-[#1e1b4b]/75 mb-6 text-sm leading-relaxed flex-grow">
          {product.description}
        </p>
        <Link
          href={`/product/${product.id}`}
          className="block w-full py-3 bg-[#ec4899] text-white font-bold rounded-xl border-4 border-[#1e1b4b] shadow-[4px_4px_0px_#1e1b4b] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#1e1b4b] transition-all text-center"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}
