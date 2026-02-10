"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/app/(data)/products";
import { EnhancedProductCard } from "./EnhancedProductCard";

interface GridViewProps {
  products: Product[];
}

export function GridView({ products }: GridViewProps) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      <AnimatePresence>
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="break-inside-avoid"
          >
            <EnhancedProductCard 
              product={product} 
              className="mb-6"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
