"use client";

import Image from "next/image";
import Link from "next/link";
import { products } from "@/app/(data)/products";
import { useCartStore } from "@/app/(lib)/store";
import { formatPrice } from "@/app/(lib)/utils";
import { Plus } from "lucide-react";
import { PlaceholderImage, getIconForCategory } from "@/app/(components)/ui/PlaceholderImage";

export function UpsellSection() {
  const { items } = useCartStore();
  
  // Filter products not in cart
  const cartProductIds = items.map(item => item.id);
  const suggestions = products.filter(p => !cartProductIds.includes(p.id)).slice(0, 3);

  if (suggestions.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t border-charcoal/10">
      <h3 className="text-sm font-bold text-charcoal mb-4 uppercase tracking-wider">
        Complete Your Look
      </h3>
      <div className="space-y-3">
        {suggestions.map((product) => (
          <div key={product.id} className="flex gap-3 group">
            <Link href={`/shop/${product.id}`} className="relative w-16 h-20 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
              {product.image === "/placeholder" ? (
                <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon={getIconForCategory(product.category)} />
              ) : (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform group-hover:scale-110"
                />
              )}
            </Link>
            <div className="flex flex-col justify-center">
              <Link href={`/shop/${product.id}`} className="text-sm font-medium text-gray-600 group-hover:text-charcoal transition-colors line-clamp-1">
                {product.name}
              </Link>
              <p className="text-xs text-gray-500 mb-2">{formatPrice(product.price)}</p>
              <Link 
                href={`/shop/${product.id}`}
                className="text-[10px] font-bold text-zen-teal flex items-center gap-1 hover:underline"
              >
                <Plus className="w-3 h-3" />
                VIEW PRODUCT
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
