"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, Instagram, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "../ui/Button";
import { useCartStore } from "@/app/(lib)/store";
import { CartDrawer } from "../cart/CartDrawer";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { totalItems, toggleCart } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-charcoal/10 bg-off-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold font-display tracking-tighter text-charcoal">ZENWAVE CO.</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-charcoal">
            <Link href="/shop" className="hover:text-zen-teal transition-colors">
              Shop
            </Link>
            <Link href="/collections" className="hover:text-zen-teal transition-colors">
              Collections
            </Link>
            <Link href="/about" className="hover:text-zen-teal transition-colors">
              About
            </Link>
            <a href="https://shopee.co.id/zenwave.co" target="_blank" rel="noopener noreferrer" className="hover:text-zen-teal transition-colors flex items-center gap-1">
               Shopee <ExternalLink className="w-3 h-3" />
            </a>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="w-9 px-0 relative" onClick={toggleCart}>
              <ShoppingBag className="h-5 w-5" />
              {mounted && totalItems() > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-electric-orange text-[10px] font-bold text-white">
                  {totalItems()}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden w-9 px-0"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden border-t border-charcoal/10 bg-off-white">
            <div className="container mx-auto flex flex-col space-y-4 p-4">
              <Link
                href="/shop"
                className="text-sm font-medium hover:text-zen-teal"
                onClick={() => setIsOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/collections"
                className="text-sm font-medium hover:text-zen-teal"
                onClick={() => setIsOpen(false)}
              >
                Collections
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium hover:text-zen-teal"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
                 <a href="https://shopee.co.id/zenwave.co" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-zen-teal flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Visit Shopee Store
                 </a>
                 <a href="https://instagram.com/zenwave._co" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-zen-teal flex items-center gap-2">
                    <Instagram className="w-4 h-4" /> @zenwave._co
                 </a>
              </div>
            </div>
          </div>
        )}
      </header>
      <CartDrawer />
    </>
  );
}
