"use client";

import { Shirt, ShoppingBag, Layers, User, Image as ImageIcon } from "lucide-react";
import { cn } from "@/app/(lib)/utils";

const PantsIcon = ({ className, strokeWidth = 1.5 }: { className?: string, strokeWidth?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
    {/* Waist */}
    <path d="M6 3H18V6H6V3Z" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Legs */}
    <path d="M6 6L5 22H10V14H14V22H19L18 6" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Fly */}
    <path d="M12 6V11" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Pockets */}
    <path d="M6 6L8 10" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18 6L16 10" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HoodieIcon = ({ className, strokeWidth = 1.5 }: { className?: string, strokeWidth?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
    {/* Body */}
    <path d="M4 8L3 12L5 21H19L21 12L20 8" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Hood */}
    <path d="M12 2C9 2 7 3.5 7 6V9H17V6C17 3.5 15 2 12 2Z" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Shoulders */}
    <path d="M7 6L4 8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 6L20 8" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Sleeves */}
    <path d="M3 12L2 14L4 16" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 12L22 14L20 16" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Pocket */}
    <path d="M8 15H16L15 21H9L8 15Z" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Drawstrings */}
    <path d="M10 9V12" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 9V12" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const JacketIcon = ({ className, strokeWidth = 1.5 }: { className?: string, strokeWidth?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
    {/* Collar */}
    <path d="M12 3L15 5H9L12 3Z" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Shoulders/Arms */}
    <path d="M9 5L4 7L3 14H6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 5L20 7L21 14H18" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Body */}
    <path d="M6 14V21H18V14" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Zipper */}
    <path d="M12 5V21" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Pockets */}
    <path d="M7 16H9" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 16H17" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CapIcon = ({ className, strokeWidth = 1.5 }: { className?: string, strokeWidth?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
    <path d="M2 12H22" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 12C7 8 9 5 12 5C15 5 17 8 17 12" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 12H22L20 16H4L2 12H7" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="5" r="1" fill="currentColor"/>
  </svg>
);

interface PlaceholderImageProps {
  className?: string;
  icon?: "shirt" | "bag" | "layers" | "user" | "image" | "pants" | "hoodie" | "jacket" | "accessory";
}

export function PlaceholderImage({ className, icon = "shirt" }: PlaceholderImageProps) {
  const Icon = {
    shirt: Shirt,
    bag: ShoppingBag,
    layers: Layers,
    user: User,
    image: ImageIcon,
    pants: PantsIcon,
    hoodie: HoodieIcon,
    jacket: JacketIcon,
    accessory: CapIcon,
  }[icon];

  return (
    <div className={cn("flex items-center justify-center bg-white/5 border border-white/10 text-gray-500", className)}>
      <Icon className="w-1/3 h-1/3 opacity-50" strokeWidth={1.5} />
    </div>
  );
}

export function getIconForCategory(category: string): "shirt" | "pants" | "hoodie" | "jacket" | "accessory" | "bag" {
  const lowerCat = category.toLowerCase();
  if (lowerCat.includes("pant") || lowerCat.includes("denim") || lowerCat.includes("bottom")) return "pants";
  if (lowerCat.includes("hoodie") || lowerCat.includes("sweat")) return "hoodie";
  if (lowerCat.includes("jacket") || lowerCat.includes("coat") || lowerCat.includes("outer")) return "jacket";
  if (lowerCat.includes("access") || lowerCat.includes("cap") || lowerCat.includes("hat")) return "accessory";
  if (lowerCat.includes("bag")) return "bag";
  return "shirt"; // Default to shirt for tops/others
}
