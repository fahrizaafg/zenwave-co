"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/app/(lib)/utils";
import { ZoomIn, Shirt, Layers } from "lucide-react";
import { PlaceholderImage, getIconForCategory } from "./PlaceholderImage";

interface ProductGalleryProps {
  images: string[];
  flatLayImage?: string;
  productName: string;
}

export function ProductGallery({ images, flatLayImage, productName }: ProductGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"model" | "flat">("model");
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const currentImage = viewMode === "flat" && flatLayImage ? flatLayImage : images[activeImageIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <div className="space-y-4 sticky top-24">
      {/* Mobile Swipe Gallery */}
      <div className="md:hidden relative w-full aspect-[3/4] bg-gray-50 rounded-sm overflow-hidden">
        <div className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide">
          {images.map((img, idx) => (
            <div key={idx} className="w-full h-full flex-shrink-0 snap-center relative">
              {img === "/placeholder" ? (
                <PlaceholderImage className="w-full h-full bg-gray-100 text-gray-400" icon={getIconForCategory(productName)} />
              ) : (
                <Image
                  src={img}
                  alt={`${productName} - View ${idx + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={idx === 0}
                />
              )}
            </div>
          ))}
          {flatLayImage && (
             <div className="w-full h-full flex-shrink-0 snap-center relative">
               {flatLayImage === "/placeholder" ? (
                 <PlaceholderImage className="w-full h-full bg-gray-100 text-gray-400" icon={getIconForCategory(productName)} />
               ) : (
                 <Image
                  src={flatLayImage}
                  alt={`${productName} - Flat Lay`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
               )}
              <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-sm">
                Flat Lay
              </div>
            </div>
          )}
        </div>
        
        {/* Mobile Dots Indicator */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
           {/* Note: In a real app we'd track scroll position for active dot. 
               For now, simple dots to indicate swipeability */}
           {[...images, ...(flatLayImage ? [flatLayImage] : [])].map((_, idx) => (
             <div key={idx} className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
           ))}
        </div>
      </div>

      {/* Desktop Main Image Container */}
      <div className="hidden md:block relative aspect-[3/4] bg-gray-50 rounded-sm overflow-hidden group">
        <div 
          className={cn("relative w-full h-full cursor-zoom-in", isZoomed ? "cursor-zoom-out" : "")}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          {currentImage === "/placeholder" ? (
            <PlaceholderImage className="w-full h-full bg-gray-100 text-gray-400" icon={getIconForCategory(productName)} />
          ) : (
            <Image
              src={currentImage}
              alt={productName}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={cn("object-cover transition-transform duration-200", isZoomed ? "scale-150" : "scale-100")}
              style={{
                transformOrigin: isZoomed ? `${mousePosition.x}% ${mousePosition.y}%` : "center center"
              }}
              priority
            />
          )}
          
          {/* Loupe hint */}
          {!isZoomed && (
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full text-charcoal opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
              <ZoomIn className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* View Toggle */}
        {flatLayImage && (
          <div className="absolute bottom-4 right-4 flex bg-white/90 backdrop-blur-md rounded-full p-1 border border-charcoal/10 shadow-sm">
            <button
              onClick={() => setViewMode("model")}
              className={cn(
                "p-2 rounded-full transition-all",
                viewMode === "model" ? "bg-charcoal text-white" : "text-charcoal hover:bg-gray-100"
              )}
              title="Model View"
            >
              <Shirt className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("flat")}
              className={cn(
                "p-2 rounded-full transition-all",
                viewMode === "flat" ? "bg-charcoal text-white" : "text-charcoal hover:bg-gray-100"
              )}
              title="Flat Lay View"
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnail Strip (Desktop Only) */}
      <div className="hidden md:flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveImageIndex(idx);
              setViewMode("model");
            }}
            className={cn(
              "relative w-20 aspect-square flex-shrink-0 rounded-sm overflow-hidden border-2 transition-all",
              activeImageIndex === idx && viewMode === "model" ? "border-zen-teal" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            {img === "/placeholder" ? (
              <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon={getIconForCategory(productName)} />
            ) : (
              <Image src={img} alt={`View ${idx + 1}`} fill sizes="80px" className="object-cover" />
            )}
          </button>
        ))}
        {flatLayImage && (
          <button
            onClick={() => setViewMode("flat")}
            className={cn(
              "relative w-20 aspect-square flex-shrink-0 rounded-sm overflow-hidden border-2 transition-all",
              viewMode === "flat" ? "border-zen-teal" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            {flatLayImage === "/placeholder" ? (
              <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon={getIconForCategory(productName)} />
            ) : (
              <Image src={flatLayImage} alt="Flat Lay" fill sizes="80px" className="object-cover" />
            )}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <Layers className="w-6 h-6 text-white" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
