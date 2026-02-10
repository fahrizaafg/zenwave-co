"use client";

import { useCartStore } from "@/app/(lib)/store";
import { Product } from "@/app/(data)/products";
import { formatPrice } from "@/app/(lib)/utils";
import { ShoppingBag, Share2, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MobileActionBarProps {
  product: Product;
}

export function MobileActionBar({ product }: MobileActionBarProps) {
  const { addItem, toggleCart, toggleWishlist, isInWishlist } = useCartStore();
  const [isVisible, setIsVisible] = useState(false);
  const [showSizes, setShowSizes] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  // Show bar only after scrolling past the main add to cart button
  // For now, we'll just show it always on mobile for simplicity or use intersection observer
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Show after 500px scroll
      setIsVisible(scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleQuickAdd = (sizeLabel: string) => {
    addItem({
      ...product,
      selectedSize: sizeLabel,
      selectedColor: product.colors?.[0]?.name,
      quantity: 1
    });
    setShowSizes(false);
    toggleCart(); // Open cart to confirm
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this ${product.name} from Zenwave Co.`,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      // Fallback
      alert("Sharing not supported on this device");
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 px-4 pb-4 pt-2 md:hidden">
      <AnimatePresence>
        {showSizes && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-full left-4 right-4 mb-2 bg-white border border-charcoal/10 rounded-lg p-4 shadow-xl"
          >
            <p className="text-xs text-gray-500 mb-2 font-mono">SELECT SIZE</p>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes?.map((size) => (
                <button
                  key={size.label}
                  disabled={size.stock === 0}
                  onClick={() => handleQuickAdd(size.label)}
                  className={`py-2 rounded border text-sm font-bold transition-colors ${
                    size.stock === 0
                      ? "border-gray-200 text-gray-400 cursor-not-allowed"
                      : "border-gray-200 hover:border-zen-teal hover:bg-zen-teal/10 text-charcoal"
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-2 items-center bg-white/90 backdrop-blur-md border border-charcoal/10 p-2 rounded-full shadow-2xl">
        <div className="flex-1 px-4">
          <p className="text-xs text-gray-500 font-mono line-clamp-1">{product.name}</p>
          <p className="text-sm font-bold text-charcoal">{formatPrice(product.price)}</p>
        </div>
        
        <button
          onClick={() => toggleWishlist(product.id)}
          className="p-3 text-charcoal hover:bg-gray-100 rounded-full transition-colors"
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-electric-orange text-electric-orange" : "text-charcoal"}`} />
        </button>

        <button
          onClick={handleShare}
          className="p-3 text-charcoal hover:bg-gray-100 rounded-full transition-colors"
        >
          <Share2 className="w-5 h-5" />
        </button>

        <button
          onClick={() => setShowSizes(!showSizes)}
          className="bg-charcoal text-white font-bold px-6 py-3 rounded-full hover:bg-charcoal/90 transition-colors flex items-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          {showSizes ? "Close" : "Buy Now"}
        </button>
      </div>
    </div>
  );
}
