"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/(data)/products";
import { useCartStore } from "@/app/(lib)/store";
import { formatPrice, cn } from "@/app/(lib)/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { PlaceholderImage, getIconForCategory } from "./PlaceholderImage";

interface EnhancedProductCardProps {
  product: Product;
  className?: string;
}

export function EnhancedProductCard({ product, className }: EnhancedProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.hex || "");
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ ...product, quantity: 1 });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Implement wishlist logic later
  };

  return (
    <Link 
      href={`/shop/${product.id}`} 
      className={cn("group relative block h-full", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-gray-100">
        {/* Main Image */}
        <motion.div
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6 }}
          className="h-full w-full"
        >
          {product.image === "/placeholder" ? (
            <PlaceholderImage className="h-full w-full bg-gray-200 text-gray-400" icon={getIconForCategory(product.category === "Accessories" ? product.name : product.category)} />
          ) : (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          )}
        </motion.div>

        {/* Zoom Image Overlay */}
        {product.gallery && product.gallery[0] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            {product.gallery[0] === "/placeholder" ? (
              <PlaceholderImage className="h-full w-full bg-gray-200 text-gray-400" icon={getIconForCategory(product.category === "Accessories" ? product.name : product.category)} />
            ) : (
              <Image
                src={product.gallery[0]}
                alt={`${product.name} alternate`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            )}
          </motion.div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badges?.map((badge) => (
            <span 
              key={badge} 
              className={cn(
                "px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white",
                badge === "Sale" ? "bg-red-500" :
                badge === "New" ? "bg-zen-teal text-charcoal" :
                "bg-charcoal"
              )}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={handleWishlist}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-charcoal hover:bg-white hover:text-red-500 transition-colors shadow-sm"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button 
            onClick={handleAddToCart}
            className={cn(
              "p-2 bg-white/90 backdrop-blur-sm rounded-full text-charcoal hover:bg-white hover:text-zen-teal transition-colors shadow-sm",
              isAdded && "text-zen-teal bg-white"
            )}
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>

        {/* Size Preview Slide Up */}
        <AnimatePresence>
          {isHovered && product.sizes && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md p-3 border-t border-gray-100"
            >
              <p className="text-[10px] font-medium text-gray-500 mb-2 uppercase text-center">Quick Add Size</p>
              <div className="flex justify-center gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    disabled={!size.available}
                    onClick={(e) => {
                      e.preventDefault();
                      if(size.available) handleAddToCart(e);
                    }}
                    className={cn(
                      "w-8 h-8 flex items-center justify-center text-xs border rounded-sm transition-colors",
                      !size.available ? "text-gray-300 border-gray-200 cursor-not-allowed decoration-slice line-through" :
                      "border-charcoal hover:bg-charcoal hover:text-white cursor-pointer"
                    )}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 space-y-1">
        <h3 className="text-sm font-medium text-charcoal group-hover:text-zen-teal transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className={cn(
            "text-sm font-bold",
            product.originalPrice ? "text-red-400" : "text-charcoal"
          )}>
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Color Swatches */}
        {product.colors && (
          <div className="flex gap-1 mt-2">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColor(color.hex);
                }}
                className={cn(
                  "w-4 h-4 rounded-full border border-gray-600 relative",
                  selectedColor === color.hex && "ring-1 ring-offset-1 ring-offset-charcoal ring-white"
                )}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
