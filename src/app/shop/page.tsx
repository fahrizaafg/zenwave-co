"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/app/(data)/products";
import { ProductCard } from "@/app/(components)/ui/ProductCard";
import { FilterSidebar } from "@/app/(components)/ui/FilterSidebar";
import { MobileFilterDrawer } from "@/app/(components)/ui/MobileFilterDrawer";
import { Filter, X, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/app/(lib)/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ViewSwitcher, ViewMode } from "../(components)/ui/ViewSwitcher";
import { GridView } from "../(components)/ui/GridView";
import { LookbookView } from "../(components)/ui/LookbookView";
import { CollectionView } from "../(components)/ui/CollectionView";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Initial state from URL or defaults
  const [filters, setFilters] = useState({
    category: searchParams.getAll("category"),
    collection: searchParams.getAll("collection"),
    fit: searchParams.getAll("fit"),
    colorPalette: searchParams.getAll("colorPalette"),
    priceRange: [
      Number(searchParams.get("minPrice")) || 0,
      Number(searchParams.get("maxPrice")) || 5000000
    ] as [number, number]
  });

  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const [viewMode, setViewMode] = useState<ViewMode>((searchParams.get("view") as ViewMode) || "grid");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    filters.category.forEach(c => params.append("category", c));
    filters.collection.forEach(c => params.append("collection", c));
    filters.fit.forEach(f => params.append("fit", f));
    filters.colorPalette.forEach(c => params.append("colorPalette", c));
    if (filters.priceRange[0] > 0) params.set("minPrice", filters.priceRange[0].toString());
    if (filters.priceRange[1] < 5000000) params.set("maxPrice", filters.priceRange[1].toString());
    if (sortBy !== "newest") params.set("sort", sortBy);
    if (viewMode !== "grid") params.set("view", viewMode);

    router.push(`/shop?${params.toString()}`, { scroll: false });
  }, [filters, sortBy, viewMode, router]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortBy, viewMode]);

  // Filter Logic
  const filteredProducts = products.filter(product => {
    if (filters.category.length > 0 && !filters.category.includes(product.category)) return false;
    if (filters.collection.length > 0 && !filters.collection.includes(product.collection)) return false;
    if (filters.fit.length > 0 && !filters.fit.includes(product.fit)) return false;
    if (filters.colorPalette.length > 0 && !filters.colorPalette.includes(product.colorPalette)) return false;
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "newest") return (a.isNew === b.isNew) ? 0 : a.isNew ? -1 : 1;
    return 0;
  });

  const removeFilter = (key: keyof typeof filters, value: string) => {
    const current = filters[key] as string[];
    setFilters({ ...filters, [key]: current.filter(v => v !== value) });
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const activeFilterCount = 
    filters.category.length + 
    filters.collection.length + 
    filters.fit.length + 
    filters.colorPalette.length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000000 ? 1 : 0);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display tracking-tighter md:text-5xl">Shop</h1>
          <p className="mt-4 text-gray-500 max-w-2xl">
            Explore our complete collection. Designed for the streets, built for impact.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Mobile Filter Trigger */}
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-charcoal/10 rounded-full text-sm font-medium hover:bg-gray-50 text-charcoal transition-colors"
          >
            <Filter className="h-4 w-4" />
            Filters {activeFilterCount > 0 && <span className="bg-zen-teal text-charcoal text-[10px] font-bold px-1.5 rounded-full">{activeFilterCount}</span>}
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-charcoal/10 rounded-full text-sm font-medium hover:bg-gray-50 text-charcoal transition-colors w-40 justify-between"
            >
              <span>
                {sortBy === "newest" && "Newest"}
                {sortBy === "price-asc" && "Price: Low to High"}
                {sortBy === "price-desc" && "Price: High to Low"}
              </span>
              <ChevronDown className="h-4 w-4" />
            </button>
            {isSortOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-charcoal/10 rounded-lg shadow-xl z-20 overflow-hidden">
                {[
                  { label: "Newest", value: "newest" },
                  { label: "Price: Low to High", value: "price-asc" },
                  { label: "Price: High to Low", value: "price-desc" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value);
                      setIsSortOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors",
                      sortBy === option.value ? "text-zen-teal font-medium" : "text-gray-500"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Filters Chips & View Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {activeFilterCount > 0 ? (
          <div className="flex flex-wrap gap-2">
            {filters.category.map(c => (
              <button key={c} onClick={() => removeFilter("category", c)} className="flex items-center gap-1 px-3 py-1 bg-white border border-charcoal/10 rounded-full text-xs text-gray-500 hover:bg-gray-50 hover:border-charcoal/20 transition-all group">
                {c} <X className="h-3 w-3 group-hover:text-red-400" />
              </button>
            ))}
            {filters.collection.map(c => (
              <button key={c} onClick={() => removeFilter("collection", c)} className="flex items-center gap-1 px-3 py-1 bg-white border border-charcoal/10 rounded-full text-xs text-gray-500 hover:bg-gray-50 hover:border-charcoal/20 transition-all group">
                {c} <X className="h-3 w-3 group-hover:text-red-400" />
              </button>
            ))}
            {filters.fit.map(c => (
              <button key={c} onClick={() => removeFilter("fit", c)} className="flex items-center gap-1 px-3 py-1 bg-white border border-charcoal/10 rounded-full text-xs text-gray-500 hover:bg-gray-50 hover:border-charcoal/20 transition-all group">
                {c} <X className="h-3 w-3 group-hover:text-red-400" />
              </button>
            ))}
            {filters.colorPalette.map(c => (
              <button key={c} onClick={() => removeFilter("colorPalette", c)} className="flex items-center gap-1 px-3 py-1 bg-white border border-charcoal/10 rounded-full text-xs text-gray-500 hover:bg-gray-50 hover:border-charcoal/20 transition-all group">
                {c} <X className="h-3 w-3 group-hover:text-red-400" />
              </button>
            ))}
            {(filters.priceRange[0] > 0 || filters.priceRange[1] < 5000000) && (
               <button onClick={() => setFilters({...filters, priceRange: [0, 5000000]})} className="flex items-center gap-1 px-3 py-1 bg-white border border-charcoal/10 rounded-full text-xs text-gray-500 hover:bg-gray-50 hover:border-charcoal/20 transition-all group">
               Price Active <X className="h-3 w-3 group-hover:text-red-400" />
             </button>
            )}
            <button 
              onClick={() => setFilters({ category: [], collection: [], fit: [], colorPalette: [], priceRange: [0, 5000000] })}
              className="text-xs text-zen-teal hover:underline ml-2"
            >
              Clear All
            </button>
          </div>
        ) : <div />}

        <ViewSwitcher currentView={viewMode} onViewChange={setViewMode} />
      </div>
      
      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </div>

        {/* Product Grid / Views */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <>
              {viewMode === "grid" && <GridView products={paginatedProducts} />}
              {viewMode === "lookbook" && <LookbookView products={paginatedProducts} />}
              {viewMode === "collection" && <CollectionView products={paginatedProducts} />}
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                  <button
                    onClick={() => {
                      setCurrentPage(p => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={currentPage === 1}
                    className="p-2 rounded-full border border-charcoal/10 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-charcoal"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1) ? (
                        <button
                          key={page}
                          onClick={() => {
                            setCurrentPage(page);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={cn(
                            "w-8 h-8 rounded-full text-sm font-medium transition-colors",
                            currentPage === page 
                              ? "bg-zen-teal text-charcoal" 
                              : "text-gray-500 hover:text-charcoal hover:bg-gray-50"
                          )}
                        >
                          {page}
                        </button>
                      ) : (
                        page === currentPage - 2 || page === currentPage + 2 ? (
                          <span key={page} className="text-gray-400">...</span>
                        ) : null
                      )
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setCurrentPage(p => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-full border border-charcoal/10 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-charcoal"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Filter className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-charcoal mb-2">No products found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your filters to find what you're looking for.</p>
              <button 
                onClick={() => setFilters({ category: [], collection: [], fit: [], colorPalette: [], priceRange: [0, 5000000] })}
                className="text-zen-teal hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      <MobileFilterDrawer 
        isOpen={isMobileFilterOpen} 
        onClose={() => setIsMobileFilterOpen(false)} 
        filters={filters} 
        setFilters={setFilters} 
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-charcoal">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
