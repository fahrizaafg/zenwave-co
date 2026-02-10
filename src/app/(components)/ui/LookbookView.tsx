"use client";

import { lookbookData } from "@/app/(data)/products";
import { Product } from "@/app/(data)/products";
import { EnhancedProductCard } from "./EnhancedProductCard";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Plus } from "lucide-react";
import { PlaceholderImage, getIconForCategory } from "./PlaceholderImage";

interface LookbookViewProps {
  products: Product[];
}

export function LookbookView({ products }: LookbookViewProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const getProductById = (id: string) => products.find((p) => p.id === id);

  return (
    <div className="space-y-24">
      {lookbookData.map((look) => (
        <div key={look.id} className="grid md:grid-cols-2 gap-8 items-center">
          {/* Look Image */}
          <div className="relative aspect-[3/4] md:aspect-[4/5] rounded-lg overflow-hidden group">
            {look.image === "/placeholder" ? (
              <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon="image" />
            ) : (
              <Image
                src={look.image}
                alt={look.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            
            {/* Hotspots */}
            {look.items.map((item, index) => {
              const product = getProductById(item.productId);
              if (!product) return null;

              return (
                <div
                  key={index}
                  className="absolute"
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                >
                  <button
                    onClick={() => setActiveHotspot(activeHotspot === item.productId ? null : item.productId)}
                    className="relative w-8 h-8 -ml-4 -mt-4 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full border border-white/50 text-white hover:bg-white hover:text-charcoal transition-all z-10"
                  >
                    <Plus className={`h-4 w-4 transition-transform ${activeHotspot === item.productId ? "rotate-45" : ""}`} />
                  </button>

                  {/* Hotspot Card */}
                  <AnimatePresence>
                    {activeHotspot === item.productId && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="absolute left-full top-0 ml-4 w-48 z-20"
                      >
                         <div className="bg-charcoal border border-white/10 rounded-lg p-3 shadow-xl">
                            <div className="relative aspect-square mb-2 rounded-sm overflow-hidden">
                              {product.image === "/placeholder" ? (
                                <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon={getIconForCategory(product.category)} />
                              ) : (
                                <Image src={product.image} alt={product.name} fill className="object-cover" />
                              )}
                            </div>
                            <p className="text-xs font-bold text-white mb-1">{product.name}</p>
                            <p className="text-xs text-zen-teal">{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(product.price)}</p>
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Look Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-display font-bold text-charcoal mb-4">{look.title}</h2>
              <p className="text-gray-600">Featured items from this look. Styled for the modern urban environment.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {look.items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return <EnhancedProductCard key={product.id} product={product} />;
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
