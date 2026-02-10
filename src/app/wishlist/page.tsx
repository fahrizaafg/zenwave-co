"use client";

import { useCartStore } from "@/app/(lib)/store";
import { products } from "@/app/(data)/products";
import { ProductCard } from "@/app/(components)/ui/ProductCard";
import { Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/app/(components)/ui/Button";
import { useEffect, useState } from "react";

export default function WishlistPage() {
  const { wishlist } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="mb-8 md:mb-12">
        <h1 className="text-4xl font-bold font-display tracking-tighter md:text-5xl flex items-center gap-4">
          <Heart className="w-8 h-8 md:w-10 md:h-10 text-electric-orange fill-electric-orange" />
          Your Wishlist
        </h1>
        <p className="mt-4 text-gray-500 max-w-2xl">
          Saved for later. Make them yours before they're gone.
        </p>
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-lg border border-charcoal/5">
          <Heart className="w-16 h-16 text-gray-300 mb-6" />
          <h2 className="text-xl font-bold text-charcoal mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-8 text-center max-w-md">
            Tap the heart icon on any product to save it here for later.
          </p>
          <Link href="/shop">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
