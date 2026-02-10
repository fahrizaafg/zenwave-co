"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FilterSidebar } from "./FilterSidebar";
import { Button } from "./Button";
import { useEffect } from "react";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: any;
  setFilters: (filters: any) => void;
}

export function MobileFilterDrawer({ isOpen, onClose, filters, setFilters }: MobileFilterDrawerProps) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 h-[85vh] rounded-t-2xl bg-white border-t border-charcoal/10 lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-charcoal/10">
              <h2 className="text-lg font-display font-bold text-charcoal">Filters</h2>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-charcoal">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <FilterSidebar 
                filters={filters} 
                setFilters={setFilters} 
                className="w-full border-none p-0 bg-transparent"
              />
            </div>
            
            <div className="p-4 border-t border-charcoal/10 bg-white pb-8">
              <Button onClick={onClose} className="w-full" size="lg">
                Show Results
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
