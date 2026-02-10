"use client";

import { Product } from "@/app/(data)/products";
import { EnhancedProductCard } from "./EnhancedProductCard";
import Image from "next/image";
import { PlaceholderImage, getIconForCategory } from "./PlaceholderImage";

interface CollectionViewProps {
  products: Product[];
}

export function CollectionView({ products }: CollectionViewProps) {
  // Group products by collection
  const collections = products.reduce((acc, product) => {
    if (!acc[product.collection]) {
      acc[product.collection] = [];
    }
    acc[product.collection].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <div className="space-y-24">
      {Object.entries(collections).map(([collectionName, collectionProducts], index) => (
        <div key={collectionName} className="relative">
          {/* Moodboard Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="md:col-span-1 bg-charcoal/5 border border-charcoal/10 rounded-lg p-8 flex flex-col justify-center">
              <span className="text-zen-teal text-sm font-mono mb-2">Collection 0{index + 1}</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-4">{collectionName}</h2>
              <p className="text-gray-600 text-sm">
                Curated selection defining the {collectionName} aesthetic. 
                {collectionName === "SS24" ? " Light fabrics and breathable cuts for the heat." :
                 collectionName === "AW24" ? " Heavy layers and technical materials for the cold." :
                 collectionName === "Archive" ? " Timeless pieces from our foundational years." :
                 " Exclusive collaborative works pushing boundaries."}
              </p>
            </div>
            <div className="md:col-span-2 relative h-64 md:h-auto rounded-lg overflow-hidden">
               {/* Use the first product image as mood image for now, ideally would be a collection cover */}
               {collectionProducts[0].image === "/placeholder" ? (
                 <PlaceholderImage className="w-full h-full bg-gray-200 text-gray-400" icon={getIconForCategory(collectionProducts[0].category)} />
               ) : (
                 <Image 
                   src={collectionProducts[0].image} 
                   alt={collectionName} 
                   fill 
                   sizes="(max-width: 768px) 100vw, 50vw"
                   className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
                 />
               )}
               <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-transparent to-transparent" />
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collectionProducts.map((product) => (
              <EnhancedProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
