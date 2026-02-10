"use client";

import { Button } from "@/app/(components)/ui/Button";
import { Product } from "@/app/(data)/products";
import { useCartStore } from "@/app/(lib)/store";

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <Button size="lg" className="flex-1" onClick={() => addItem({ ...product, quantity: 1 })}>
        Add to Cart
      </Button>
      <Button variant="outline" size="lg" className="flex-1">
        Save for Later
      </Button>
    </div>
  );
}
