import Image from "next/image";
import Link from "next/link";
import GarmentArt from "@/components/GarmentArt";
import { formatPrice } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const img = product.images[0]?.url;
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
        {img ? (
          <Image
            src={img}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <GarmentArt
            name={product.name}
            category={product.category}
            color={product.colors[0]}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        )}
        {product.stock === 0 && (
          <span className="absolute left-2 top-2 rounded bg-black px-2 py-1 text-xs text-white">Sold out</span>
        )}
      </div>
      <div className="mt-2">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
        {product.colors.length > 1 && (
          <p className="text-xs text-gray-500">{product.colors.length} colours</p>
        )}
      </div>
    </Link>
  );
}
