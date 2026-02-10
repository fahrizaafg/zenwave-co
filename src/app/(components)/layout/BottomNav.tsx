"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Heart, User, Search } from "lucide-react";
import { cn } from "@/app/(lib)/utils";
import { useCartStore } from "@/app/(lib)/store";
import { useEffect, useState } from "react";

export function BottomNav() {
  const pathname = usePathname();
  const { totalItems, toggleCart, wishlist } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/shop", icon: Search, label: "Shop" },
    { href: "/wishlist", icon: Heart, label: "Wishlist", hasBadge: wishlist.length > 0 },
  ];

  // Hide on desktop (md and up)
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-charcoal/10 px-6 py-3 md:hidden safe-area-bottom">
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors relative",
                isActive ? "text-zen-teal" : "text-gray-500 hover:text-charcoal"
              )}
            >
              <div className="relative">
                <item.icon className="w-6 h-6" />
                {item.hasBadge && mounted && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-electric-orange rounded-full border-2 border-white" />
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        
        {/* Cart Button */}
        <button
          onClick={toggleCart}
          className="flex flex-col items-center gap-1 text-gray-500 hover:text-charcoal relative"
        >
          <div className="relative">
            <ShoppingBag className="w-6 h-6" />
            {mounted && totalItems() > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-electric-orange text-[10px] font-bold text-white">
                {totalItems()}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>
      </div>
    </div>
  );
}
