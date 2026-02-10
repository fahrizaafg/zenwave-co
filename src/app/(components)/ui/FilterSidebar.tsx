"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { cn, formatPrice } from "@/app/(lib)/utils";
import { Button } from "./Button";
import { motion, AnimatePresence } from "framer-motion";

interface FilterSectionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const FilterSection = ({ title, isOpen, onToggle, children }: FilterSectionProps) => {
  return (
    <div className="border-b border-charcoal/10 py-4">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between text-sm font-medium text-charcoal hover:text-zen-teal transition-colors"
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface FilterOption {
  id: string;
  label: string;
}

interface FilterSidebarProps {
  filters: {
    category: string[];
    collection: string[];
    fit: string[];
    colorPalette: string[];
    priceRange: [number, number];
  };
  setFilters: (filters: any) => void;
  className?: string;
}

export function FilterSidebar({ filters, setFilters, className }: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState({
    category: true,
    collection: true,
    fit: false,
    colorPalette: false,
    price: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCheckboxChange = (section: string, value: string) => {
    const currentValues = filters[section as keyof typeof filters] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    
    setFilters({ ...filters, [section]: newValues });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, index: 0 | 1) => {
    const newVal = parseInt(e.target.value);
    const newRange = [...filters.priceRange] as [number, number];
    newRange[index] = newVal;
    setFilters({ ...filters, priceRange: newRange });
  };

  const filterOptions = {
    category: ["T-Shirts", "Hoodies", "Pants", "Accessories"],
    collection: ["SS24", "AW24", "Archive", "Collaboration"],
    fit: ["Oversized", "Regular", "Slim"],
    colorPalette: ["Monochrome", "Earth Tones", "Bold Colors"],
  };

  return (
    <div className={cn("w-64 flex-shrink-0 bg-white p-6 rounded-lg border border-charcoal/10", className)}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-display font-bold text-charcoal">Filters</h3>
        <button 
          onClick={() => setFilters({
            category: [],
            collection: [],
            fit: [],
            colorPalette: [],
            priceRange: [0, 5000000]
          })}
          className="text-xs text-gray-500 hover:text-charcoal underline"
        >
          Reset
        </button>
      </div>

      <FilterSection
        title="Category"
        isOpen={openSections.category}
        onToggle={() => toggleSection("category")}
      >
        {filterOptions.category.map((option) => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={filters.category.includes(option)}
                onChange={() => handleCheckboxChange("category", option)}
                className="peer h-4 w-4 appearance-none rounded border border-gray-300 bg-transparent checked:border-zen-teal checked:bg-zen-teal focus:ring-1 focus:ring-zen-teal/50 transition-all"
              />
              <svg
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-charcoal opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 group-hover:text-charcoal transition-colors">{option}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection
        title="Collection"
        isOpen={openSections.collection}
        onToggle={() => toggleSection("collection")}
      >
        {filterOptions.collection.map((option) => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={filters.collection.includes(option)}
                onChange={() => handleCheckboxChange("collection", option)}
                className="peer h-4 w-4 appearance-none rounded border border-gray-300 bg-transparent checked:border-zen-teal checked:bg-zen-teal focus:ring-1 focus:ring-zen-teal/50 transition-all"
              />
              <svg
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-charcoal opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 group-hover:text-charcoal transition-colors">{option}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection
        title="Price Range"
        isOpen={openSections.price}
        onToggle={() => toggleSection("price")}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{formatPrice(filters.priceRange[0])}</span>
            <span>{formatPrice(filters.priceRange[1])}</span>
          </div>
          <div className="relative h-2 bg-gray-200 rounded-full">
            <input
              type="range"
              min={0}
              max={5000000}
              step={50000}
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(e, 1)}
              className="absolute w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute h-full bg-zen-teal rounded-full"
              style={{ width: `${(filters.priceRange[1] / 5000000) * 100}%` }}
            />
            <div 
              className="absolute h-4 w-4 bg-white border border-charcoal/10 rounded-full shadow-md top-1/2 -translate-y-1/2 -ml-2 pointer-events-none"
              style={{ left: `${(filters.priceRange[1] / 5000000) * 100}%` }}
            />
          </div>
        </div>
      </FilterSection>

      <FilterSection
        title="Fit"
        isOpen={openSections.fit}
        onToggle={() => toggleSection("fit")}
      >
        {filterOptions.fit.map((option) => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={filters.fit.includes(option)}
                onChange={() => handleCheckboxChange("fit", option)}
                className="peer h-4 w-4 appearance-none rounded border border-gray-300 bg-transparent checked:border-zen-teal checked:bg-zen-teal focus:ring-1 focus:ring-zen-teal/50 transition-all"
              />
               <svg
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-charcoal opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 group-hover:text-charcoal transition-colors">{option}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection
        title="Color Palette"
        isOpen={openSections.colorPalette}
        onToggle={() => toggleSection("colorPalette")}
      >
        {filterOptions.colorPalette.map((option) => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={filters.colorPalette.includes(option)}
                onChange={() => handleCheckboxChange("colorPalette", option)}
                className="peer h-4 w-4 appearance-none rounded border border-gray-300 bg-transparent checked:border-zen-teal checked:bg-zen-teal focus:ring-1 focus:ring-zen-teal/50 transition-all"
              />
               <svg
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-charcoal opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 group-hover:text-charcoal transition-colors">{option}</span>
          </label>
        ))}
      </FilterSection>
    </div>
  );
}
