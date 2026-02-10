"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/(data)/products";
import { Button } from "./Button";
import { useCartStore } from "@/app/(lib)/store";
import { formatPrice } from "@/app/(lib)/utils";
import { PlaceholderImage, getIconForCategory } from "./PlaceholderImage";
import { Heart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCartStore();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative overflow-hidden bg-white border border-charcoal/5">
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-2 right-2 z-10 p-3 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-charcoal transition-all shadow-sm active:scale-95"
        >
          <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? "fill-electric-orange text-electric-orange" : "text-charcoal"}`} />
        </button>
        {product.image === "/placeholder" ? (
          <PlaceholderImage className="h-full w-full bg-gray-200 text-gray-400" icon={getIconForCategory(product.category)} />
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            width={500}
            height={667}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        )}
        {product.isNew && (
          <div className="absolute top-2 left-2 bg-electric-orange text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">
            New
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0 bg-white/90 backdrop-blur-sm">
          <Button 
            className="w-full" 
            size="sm"
            onClick={() => addItem({ ...product, quantity: 1 })}
          >
            Add to Cart
          </Button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold font-display text-charcoal">
          <Link href={`/shop/${product.id}`}>
            <span aria-hidden="true" className="absolute inset-0" />
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        <p className="mt-2 text-sm font-medium text-charcoal">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}
