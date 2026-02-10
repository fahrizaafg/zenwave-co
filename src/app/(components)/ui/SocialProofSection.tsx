"use client";

import { SocialProofImage } from "@/app/(data)/products";
import Image from "next/image";
import { Leaf, Droplets, RefreshCcw } from "lucide-react";
import { PlaceholderImage } from "./PlaceholderImage";

interface SocialProofSectionProps {
  images?: SocialProofImage[];
  metrics?: { label: string; value: string }[];
}

export function SocialProofSection({ images, metrics }: SocialProofSectionProps) {
  return (
    <div className="grid md:grid-cols-2 gap-12 mt-24 border-t border-charcoal/10 pt-16">
      {/* UGC Section */}
      <div className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h3 className="text-2xl font-display font-bold text-charcoal">Seen on the Streets</h3>
          <span className="text-sm text-zen-teal">#ZenWaveCo</span>
        </div>
        
        {images && images.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {images.map((img) => (
              <div key={img.id} className="relative aspect-square rounded-sm overflow-hidden group">
                {img.imageUrl === "/placeholder" ? (
                  <PlaceholderImage className="w-full h-full bg-gray-100 text-gray-400" icon="user" />
                ) : (
                  <Image 
                    src={img.imageUrl} 
                    alt={`Styled by ${img.user}`} 
                    fill 
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                  <span className="text-xs text-white font-medium">{img.user}</span>
                </div>
              </div>
            ))}
             <div className="relative aspect-square rounded-sm overflow-hidden bg-gray-50 flex items-center justify-center border border-charcoal/10 border-dashed hover:border-zen-teal/50 hover:bg-gray-100 transition-all cursor-pointer group">
               <div className="text-center p-4">
                 <p className="text-sm text-gray-500 group-hover:text-charcoal mb-1">Add Yours</p>
                 <p className="text-[10px] text-gray-400">Tag @zenwaveco to be featured</p>
               </div>
             </div>
          </div>
        ) : (
          <p className="text-gray-500 italic">Be the first to share your look.</p>
        )}
      </div>

      {/* Sustainability Impact */}
      <div className="space-y-6">
        <h3 className="text-2xl font-display font-bold text-charcoal">Sustainability Impact</h3>
        <div className="bg-gray-50 rounded-lg p-6 border border-charcoal/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             {metrics?.map((metric, idx) => (
               <div key={idx} className="flex items-start gap-3">
                 <div className="w-10 h-10 rounded-full bg-zen-teal/10 flex items-center justify-center flex-shrink-0">
                    {metric.label.toLowerCase().includes("water") ? <Droplets className="w-5 h-5 text-zen-teal" /> : 
                     metric.label.toLowerCase().includes("bottle") ? <RefreshCcw className="w-5 h-5 text-zen-teal" /> :
                     <Leaf className="w-5 h-5 text-zen-teal" />}
                 </div>
                 <div>
                   <p className="text-2xl font-bold text-charcoal">{metric.value}</p>
                   <p className="text-sm text-gray-500">{metric.label}</p>
                 </div>
               </div>
             ))}
             {!metrics && (
               <div className="col-span-2 text-center py-4">
                 <Leaf className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                 <p className="text-gray-500 text-sm">Standard sustainable packaging included.</p>
               </div>
             )}
          </div>
          
          <div className="mt-6 pt-6 border-t border-charcoal/10">
            <p className="text-xs text-gray-500 leading-relaxed">
              We are committed to reducing our environmental footprint. This product is made in fair-trade certified facilities and uses eco-friendly dyes. 
              <span className="text-zen-teal hover:underline ml-1 cursor-pointer">Learn more about our responsibility.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
