"use client";

import { useState } from "react";
import { Product, ProductSize, ProductColor, BundleDeal, products } from "@/app/(data)/products";
import { formatPrice } from "@/app/(lib)/utils";
import { Check, Info, ShoppingBag, Plus } from "lucide-react";
import { cn } from "@/app/(lib)/utils";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/app/(lib)/store";

import { PlaceholderImage, getIconForCategory } from "./PlaceholderImage";

interface CustomizationSelectorProps {
  product: Product;
}

export function CustomizationSelector({ product }: CustomizationSelectorProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(product.colors?.[0] || null);
  const [selectedCustomization, setSelectedCustomization] = useState<string | null>(null);
  const [customText, setCustomText] = useState("");
  const [isAdded, setIsAdded] = useState(false);
  const { addItem, items } = useCartStore();

  const basePrice = product.price;
  const customizationOption = product.customizationOptions?.find(c => c.type === selectedCustomization);
  const customizationPrice = customizationOption?.price || 0;
  const totalPrice = basePrice + customizationPrice;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    
    addItem({
      ...product,
      selectedSize: selectedSize.label,
      selectedColor: selectedColor?.name,
      customization: customizationOption ? {
        type: customizationOption.label,
        text: customText,
        price: customizationOption.price
      } : undefined,
      quantity: 1
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleAddBundle = (dealId: string) => {
    const bundleProduct = products.find(p => p.id === dealId);
    if (bundleProduct) {
      // Add with default/first options
      addItem({
        ...bundleProduct,
        selectedSize: bundleProduct.sizes?.[0]?.label,
        selectedColor: bundleProduct.colors?.[0]?.name,
        quantity: 1
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Price Display */}
      <div className="space-y-1 border-b border-charcoal/10 pb-6">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-display font-bold text-charcoal">
            {formatPrice(totalPrice)}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        {customizationPrice > 0 && (
          <p className="text-sm text-zen-teal">
            Includes {formatPrice(customizationPrice)} customization
          </p>
        )}
      </div>

      {/* Color Selector */}
      {product.colors && (
        <div className="space-y-3">
          <span className="text-sm font-medium text-gray-500">Color: <span className="text-charcoal">{selectedColor?.name}</span></span>
          <div className="flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  "w-10 h-10 rounded-full border-2 relative transition-all",
                  selectedColor?.name === color.name ? "border-charcoal ring-2 ring-charcoal/20" : "border-transparent hover:scale-110"
                )}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {selectedColor?.name === color.name && (
                  <Check className={cn("w-5 h-5 absolute inset-0 m-auto", color.name === "Off White" ? "text-charcoal" : "text-white")} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size Selector */}
      {product.sizes && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
             <span className="text-sm font-medium text-gray-500">Size: <span className="text-charcoal">{selectedSize?.label || "Select Size"}</span></span>
             <button className="text-xs text-zen-teal underline flex items-center gap-1">
               <Info className="w-3 h-3" /> Size Guide
             </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.sizes.map((size) => (
              <button
                key={size.label}
                disabled={!size.available}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "py-3 border rounded-sm text-sm font-medium transition-all relative overflow-hidden",
                  !size.available 
                    ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50" 
                    : selectedSize?.label === size.label
                      ? "border-zen-teal bg-zen-teal/10 text-charcoal"
                      : "border-gray-200 text-gray-500 hover:border-charcoal hover:text-charcoal"
                )}
              >
                {size.label}
                {!size.available && (
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-[120%] h-[1px] bg-gray-400 rotate-45" />
                   </div>
                )}
                {/* Low Stock Indicator */}
                {size.available && size.stock && size.stock < 5 && (
                  <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-electric-orange rounded-full m-1" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Customization Options */}
      {product.customizationOptions && (
        <div className="space-y-4 pt-4 border-t border-charcoal/10">
          <span className="text-sm font-medium text-gray-500">Personalization (Optional)</span>
          <div className="space-y-3">
            {product.customizationOptions.map((option) => (
              <div key={option.type} className="flex items-start gap-3">
                <div className="flex h-5 items-center">
                  <input
                    id={option.type}
                    name="customization"
                    type="radio"
                    checked={selectedCustomization === option.type}
                    onChange={() => {
                      if (selectedCustomization === option.type) {
                         setSelectedCustomization(null);
                      } else {
                         setSelectedCustomization(option.type);
                      }
                    }}
                    className="h-4 w-4 rounded border-gray-300 text-zen-teal focus:ring-zen-teal bg-transparent"
                  />
                </div>
                <div className="text-sm leading-none">
                  <label htmlFor={option.type} className="font-medium text-charcoal cursor-pointer">
                    {option.label} (+{formatPrice(option.price)})
                  </label>
                </div>
              </div>
            ))}
            
            {/* Text Input for Customization */}
            <AnimatePresence>
              {selectedCustomization && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <input
                    type="text"
                    placeholder="Enter your initials or text..."
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    maxLength={10}
                    className="w-full bg-gray-50 border border-gray-200 rounded-sm p-3 text-sm text-charcoal focus:outline-none focus:border-zen-teal placeholder:text-gray-400"
                  />
                  <p className="text-[10px] text-gray-500 mt-1 text-right">Max 10 characters</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-6 space-y-4">
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize || (!!selectedCustomization && !customText)}
          className={cn(
            "w-full py-4 px-8 rounded-sm font-bold text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2",
            isAdded 
              ? "bg-green-500 text-white"
              : !selectedSize || (!!selectedCustomization && !customText)
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-charcoal text-white hover:bg-zen-teal hover:text-white"
          )}
        >
          {isAdded ? (
            <>
              <Check className="w-5 h-5" /> Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag className="w-5 h-5" /> Add to Cart
            </>
          )}
        </button>

        {/* Bundle Deals */}
        {product.bundleDeals && product.bundleDeals.length > 0 && (
          <div className="bg-charcoal p-4 rounded-sm border border-charcoal/10 mt-6">
            <h4 className="text-sm font-bold text-white mb-3">Complete the Look</h4>
            <div className="space-y-3">
              {product.bundleDeals.map(deal => (
                <div key={deal.id} className="flex items-center gap-4">
                  <div className="relative w-12 h-16 bg-gray-800 rounded-sm overflow-hidden">
                    {deal.image === '/placeholder' ? (
                      <PlaceholderImage icon={getIconForCategory(deal.name)} className="w-full h-full" />
                    ) : (
                      <Image src={deal.image} alt={deal.name} fill className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white line-clamp-1">{deal.name}</p>
                    <p className="text-xs text-gray-400">{formatPrice(deal.price)}</p>
                  </div>
                  <button 
                    onClick={() => handleAddBundle(deal.id)}
                    className="text-zen-teal hover:text-white p-2 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
