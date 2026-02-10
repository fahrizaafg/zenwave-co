"use client";

import Image from "next/image";
import { Minus, Plus, Trash2, AlertCircle, Check, Heart } from "lucide-react";
import { CartItem as CartItemType, useCartStore } from "@/app/(lib)/store";
import { formatPrice } from "@/app/(lib)/utils";
import { PlaceholderImage, getIconForCategory } from "@/app/(components)/ui/PlaceholderImage";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem, userPreferences, toggleWishlist, isInWishlist } = useCartStore();

  // Find stock for selected size
  const selectedSizeData = item.sizes?.find(s => s.label === item.selectedSize);
  const currentStock = selectedSizeData?.stock || 0;
  
  // Check low stock
  const isLowStock = currentStock < 5 && currentStock > 0;
  const isOutOfStock = currentStock === 0;

  // Check size preference
  const isPreferredSize = userPreferences.preferredSize === item.selectedSize;
  const showSizeReminder = !isPreferredSize && userPreferences.preferredSize && item.category !== "Accessories";

  const handleMoveToWishlist = () => {
    toggleWishlist(item.id);
    removeItem(item.cartId);
  };

  return (
    <div className="flex gap-4 p-4 border-b border-charcoal/10 bg-gray-50 hover:bg-gray-100 transition-colors">
      {/* Image */}
      <div className="relative w-20 h-24 flex-shrink-0 bg-gray-200 rounded-sm overflow-hidden group">
        {item.image === "/placeholder" ? (
          <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon={getIconForCategory(item.category)} />
        ) : (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
          />
        )}
        <button 
          onClick={handleMoveToWishlist}
          className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-electric-orange"
          title="Save for Later"
        >
          <Heart className="w-3 h-3" />
        </button>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h4 className="text-sm font-bold text-charcoal truncate pr-2">{item.name}</h4>
            <button 
              onClick={() => removeItem(item.cartId)}
              className="text-gray-500 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="text-xs text-gray-400 mt-1 space-y-1">
            <p>Size: <span className="text-charcoal">{item.selectedSize}</span> • Color: <span className="text-charcoal">{item.selectedColor}</span></p>
            {item.customization && (
              <p className="text-electric-orange">
                + {item.customization.type}: {item.customization.text}
              </p>
            )}
          </div>

          {/* Warnings/Reminders */}
          <div className="mt-2 space-y-1">
            {isLowStock && (
              <p className="flex items-center gap-1 text-[10px] text-orange-400 font-medium">
                <AlertCircle className="w-3 h-3" />
                Only {currentStock} left!
              </p>
            )}
            {showSizeReminder && (
              <p className="flex items-center gap-1 text-[10px] text-zen-teal font-medium">
                <Check className="w-3 h-3" />
                You usually wear {userPreferences.preferredSize}
              </p>
            )}
          </div>
        </div>

        {/* Price & Quantity */}
        <div className="flex justify-between items-end mt-2">
          <p className="text-sm font-medium text-charcoal">
            {formatPrice((item.price + (item.customization?.price || 0)) * item.quantity)}
          </p>
          
          <div className="flex items-center gap-3 bg-white border border-charcoal/20 rounded-full px-2 py-1">
            <button 
              onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
              className="text-charcoal hover:text-zen-teal disabled:opacity-50"
              disabled={item.quantity <= 1}
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-xs font-bold w-3 text-center">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
              className="text-charcoal hover:text-zen-teal disabled:opacity-50"
              disabled={item.quantity >= currentStock}
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
