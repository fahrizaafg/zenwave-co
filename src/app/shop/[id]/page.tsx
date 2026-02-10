import { notFound } from "next/navigation";
import { products } from "@/app/(data)/products";
import { Navbar } from "@/app/(components)/layout/Navbar";
import { Footer } from "@/app/(components)/layout/Footer";
import { ProductGallery } from "@/app/(components)/ui/ProductGallery";
import { CustomizationSelector } from "@/app/(components)/ui/CustomizationSelector";
import { SocialProofSection } from "@/app/(components)/ui/SocialProofSection";
import { MobileActionBar } from "@/app/(components)/ui/MobileActionBar";
import { ArrowLeft, Share2, Heart } from "lucide-react";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // NOTE: In a real app with client component, we'd use navigator.share here. 
  // Since this is a server component, the logic is in MobileActionBar (client) 
  // or we need a client wrapper for the header buttons.
  // For now, the MobileActionBar handles the main sharing action on mobile.

  return (
    <div className="min-h-screen bg-white text-charcoal font-sans selection:bg-zen-teal selection:text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-16">
        {/* Breadcrumb / Back */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/shop" className="flex items-center gap-2 text-sm text-gray-500 hover:text-charcoal transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </Link>
          <div className="flex gap-4">
            <button className="text-gray-400 hover:text-charcoal transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="text-gray-400 hover:text-electric-orange transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Gallery (7 cols) */}
          <div className="lg:col-span-7">
            <ProductGallery 
              images={[product.image, ...(product.gallery || [])]} 
              flatLayImage={product.flatLayImage}
              productName={product.name} 
            />
          </div>

          {/* Right: Info & Customization (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-8">
              {/* Title & Badges */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                   <span className="bg-gray-100 text-charcoal text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-sm">
                     {product.collection} Collection
                   </span>
                   {product.sustainabilityBadges?.map(badge => (
                     <span key={badge} className="bg-green-100 text-green-700 border border-green-200 text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-sm">
                       {badge}
                     </span>
                   ))}
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight text-charcoal">
                  {product.name}
                </h1>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || "Designed for the modern urban environment. Featuring premium materials and a relaxed fit for maximum comfort and style."}
                </p>
                
                {/* Material Breakdown */}
                {product.materialBreakdown && (
                  <div className="flex gap-4 text-xs text-gray-500 pt-2">
                    {product.materialBreakdown.map((item, idx) => (
                      <span key={idx} className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-zen-teal" />
                        {item.percentage}% {item.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Selector Component */}
              <CustomizationSelector product={product} />
            </div>
          </div>
        </div>

        {/* Bottom: Social Proof & Sustainability */}
        <SocialProofSection 
          images={product.socialProofImages} 
          metrics={product.sustainabilityMetrics} 
        />

        <MobileActionBar product={product} />
        
      </main>

      <Footer />
    </div>
  );
}
