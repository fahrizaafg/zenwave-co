"use client";

import { useState } from "react";
import { LayoutGrid, BookOpen, Layers } from "lucide-react";
import { cn } from "@/app/(lib)/utils";

export type ViewMode = "grid" | "lookbook" | "collection";

interface ViewSwitcherProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ViewSwitcher({ currentView, onViewChange }: ViewSwitcherProps) {
  const views: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: "grid", label: "Grid", icon: <LayoutGrid className="h-4 w-4" /> },
    { id: "lookbook", label: "Lookbook", icon: <BookOpen className="h-4 w-4" /> },
    { id: "collection", label: "Collection", icon: <Layers className="h-4 w-4" /> },
  ];

  return (
    <div className="flex items-center bg-white border border-charcoal/10 rounded-full p-1">
      {views.map((view) => (
        <button
          key={view.id}
          onClick={() => onViewChange(view.id)}
          className={cn(
            "flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
            currentView === view.id
              ? "bg-charcoal text-white shadow-md"
              : "text-gray-500 hover:text-charcoal hover:bg-gray-100"
          )}
        >
          {view.icon}
          <span className="hidden sm:inline">{view.label}</span>
        </button>
      ))}
    </div>
  );
}
