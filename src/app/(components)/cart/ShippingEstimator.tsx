"use client";

import { useState } from "react";
import { Truck, MapPin } from "lucide-react";

interface ShippingEstimatorProps {
  onEstimateChange: (cost: number, method: string, location: string) => void;
}

const CITIES = ["Jakarta", "Bandung", "Surabaya", "Bali", "Yogyakarta", "Medan", "Other"];
const METHODS = [
  { name: "JNE Regular (3-5 days)", base: 9000 },
  { name: "JNE YES (1 day)", base: 18000 },
  { name: "GoSend Instant", base: 25000 },
];

export function ShippingEstimator({ onEstimateChange }: ShippingEstimatorProps) {
  const [city, setCity] = useState("");
  const [method, setMethod] = useState(METHODS[0].name);

  const handleEstimate = () => {
    if (!city) return;
    
    const selectedMethod = METHODS.find(m => m.name === method);
    const cost = selectedMethod ? selectedMethod.base : 0;
    // Simple logic: Bali/Medan is more expensive
    const finalCost = (city === "Bali" || city === "Medan") ? cost * 1.5 : cost;
    
    onEstimateChange(finalCost, method, city);
  };

  return (
    <div className="bg-gray-50 p-4 rounded-sm border border-charcoal/10 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
        <Truck className="w-4 h-4" /> Shipping Estimator
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        <select 
          className="bg-white border border-charcoal/20 text-xs text-charcoal p-2 rounded-sm focus:outline-none focus:border-zen-teal"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">Select City</option>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select 
          className="bg-white border border-charcoal/20 text-xs text-charcoal p-2 rounded-sm focus:outline-none focus:border-zen-teal"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          {METHODS.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
        </select>
      </div>
      
      <button 
        onClick={handleEstimate}
        disabled={!city}
        className="w-full bg-charcoal hover:bg-charcoal/90 text-xs font-bold text-white py-2 rounded-sm transition-colors disabled:opacity-50"
      >
        CALCULATE SHIPPING
      </button>
    </div>
  );
}
