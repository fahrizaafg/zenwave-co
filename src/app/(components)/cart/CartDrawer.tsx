"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, MessageCircle } from "lucide-react";
import { useCartStore } from "@/app/(lib)/store";
import { formatPrice } from "@/app/(lib)/utils";
import { CartItem } from "./CartItem";
import { UpsellSection } from "./UpsellSection";
import { ShippingEstimator } from "./ShippingEstimator";

export function CartDrawer() {
  const { isOpen, toggleCart, items, totalPrice, clearCart } = useCartStore();
  const [shippingCost, setShippingCost] = useState(0);
  const [shippingDetails, setShippingDetails] = useState({ method: "Pending", location: "Pending" });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  const subtotal = totalPrice();
  const total = subtotal + shippingCost;
  
  // Bundle Logic: 10% off if subtotal > 1.500.000
  const isBundleUnlocked = subtotal > 1500000;
  const discount = isBundleUnlocked ? subtotal * 0.1 : 0;
  const finalTotal = total - discount;

  const handleShippingChange = (cost: number, method: string, location: string) => {
    setShippingCost(cost);
    setShippingDetails({ method, location });
  };

  const handleCheckout = () => {
    const message = `ZENWAVE CO ORDER:

ITEMS:
${items.map(i => `• ${i.name} - ${i.selectedSize || 'N/A'}/${i.selectedColor || 'N/A'} x${i.quantity} = ${formatPrice((i.price + (i.customization?.price || 0)) * i.quantity)}`).join('\n')}

SUBTOTAL: ${formatPrice(subtotal)}
DISCOUNT: ${isBundleUnlocked ? `- ${formatPrice(discount)} (Bundle Deal)` : '0'}
SHIPPING: ${formatPrice(shippingCost)} (${shippingDetails.method} to ${shippingDetails.location})

TOTAL: ${formatPrice(finalTotal)}

CUSTOMER:
Name: 
Notes: 

PAYMENT: Bank Transfer / QRIS`;

    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full md:w-[450px] bg-white border-l border-charcoal/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
              <h2 className="text-xl font-display font-bold text-charcoal flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                YOUR CART ({items.length})
              </h2>
              <button onClick={toggleCart} className="text-gray-400 hover:text-charcoal transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-charcoal/10 scrollbar-track-transparent">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Your cart is empty.</p>
                  <button onClick={toggleCart} className="text-zen-teal hover:underline font-bold text-sm">
                    START SHOPPING
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Items */}
                  <div className="space-y-0">
                    {items.map((item) => (
                      <CartItem key={item.cartId} item={item} />
                    ))}
                  </div>

                  {/* Upsell */}
                  <UpsellSection />

                  {/* Shipping */}
                  <ShippingEstimator onEstimateChange={handleShippingChange} />
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-charcoal/10 space-y-4">
                {/* Bundle Visual */}
                {isBundleUnlocked ? (
                  <div className="bg-zen-teal/20 border border-zen-teal/50 p-2 rounded-sm text-center">
                    <p className="text-xs text-zen-teal font-bold uppercase tracking-wider">
                      Bundle Unlocked: 10% OFF applied!
                    </p>
                  </div>
                ) : (
                  <div className="bg-gray-100 p-2 rounded-sm text-center">
                     <p className="text-xs text-gray-500">
                       Add {formatPrice(1500000 - subtotal)} more to unlock <span className="text-charcoal font-bold">10% OFF</span>
                     </p>
                     <div className="h-1 bg-gray-200 mt-2 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-electric-orange" 
                         style={{ width: `${Math.min((subtotal / 1500000) * 100, 100)}%` }}
                       />
                     </div>
                  </div>
                )}

                {/* Summary */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {shippingCost > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>Shipping</span>
                      <span>{formatPrice(shippingCost)}</span>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex justify-between text-electric-orange font-bold">
                      <span>Discount</span>
                      <span>- {formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-charcoal pt-2 border-t border-charcoal/10">
                    <span>TOTAL</span>
                    <span>{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-sm flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.5)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  CHECKOUT VIA WHATSAPP
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
