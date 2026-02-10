export interface ProductSize {
  label: string;
  available: boolean;
  stock?: number;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface BundleDeal {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface SocialProofImage {
  id: string;
  imageUrl: string;
  user: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // For sale items
  category: string;
  collection: string;
  fit: string;
  colorPalette: string;
  image: string;
  gallery?: string[]; // Additional images for zoom/hover
  flatLayImage?: string; // For toggle view
  badges?: ("New" | "Best Seller" | "Limited" | "Sale")[];
  sustainabilityBadges?: string[];
  materialBreakdown?: { name: string; percentage: number }[];
  sustainabilityMetrics?: { label: string; value: string }[];
  sizes?: ProductSize[];
  colors?: ProductColor[];
  customizationOptions?: { type: string; label: string; price: number }[];
  bundleDeals?: BundleDeal[];
  socialProofImages?: SocialProofImage[];
  isNew?: boolean;
  description?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Oversized Concrete Tee",
    price: 450000,
    category: "T-Shirts",
    collection: "SS24",
    fit: "Oversized",
    colorPalette: "Monochrome",
    image: "/placeholder",
    gallery: ["/placeholder", "/placeholder", "/placeholder"],
    flatLayImage: "/placeholder",
    isNew: true,
    badges: ["New", "Best Seller"],
    sustainabilityBadges: ["Organic Cotton", "Fair Trade"],
    materialBreakdown: [
      { name: "Organic Cotton", percentage: 100 }
    ],
    sustainabilityMetrics: [
      { label: "Water Saved", value: "50L" },
      { label: "CO2 Reduced", value: "2kg" }
    ],
    sizes: [
      { label: "S", available: true, stock: 10 },
      { label: "M", available: true, stock: 5 },
      { label: "L", available: false, stock: 0 },
      { label: "XL", available: true, stock: 2 }
    ],
    colors: [
      { name: "Concrete Gray", hex: "#2D2D2D" },
      { name: "Off White", hex: "#FAFAF9" }
    ],
    customizationOptions: [
      { type: "embroidery", label: "Initials Embroidery", price: 50000 },
      { type: "print", label: "Custom Back Print", price: 100000 }
    ],
    bundleDeals: [
      { id: "2", name: "Zen Tech Cargo Pants", price: 899000, image: "/placeholder" }
    ],
    socialProofImages: [
      { id: "u1", imageUrl: "/placeholder", user: "@urban_walker" },
      { id: "u2", imageUrl: "/placeholder", user: "@zen_life" }
    ]
  },
  {
    id: "2",
    name: "Zen Tech Cargo Pants",
    price: 899000,
    originalPrice: 1200000,
    category: "Pants",
    collection: "AW24",
    fit: "Regular",
    colorPalette: "Earth Tones",
    image: "/placeholder",
    gallery: ["/placeholder", "/placeholder"],
    flatLayImage: "/placeholder",
    badges: ["Sale"],
    sustainabilityBadges: ["Recycled Polyester"],
    materialBreakdown: [
      { name: "Recycled Polyester", percentage: 60 },
      { name: "Cotton", percentage: 40 }
    ],
    sustainabilityMetrics: [
      { label: "Plastic Bottles Recycled", value: "12" }
    ],
    sizes: [
      { label: "30", available: true, stock: 8 },
      { label: "32", available: true, stock: 15 },
      { label: "34", available: true, stock: 4 }
    ],
    colors: [
      { name: "Olive", hex: "#556B2F" },
      { name: "Black", hex: "#000000" }
    ],
    customizationOptions: [
      { type: "patch", label: "Add Tactical Patch", price: 35000 }
    ],
    bundleDeals: [
      { id: "1", name: "Oversized Concrete Tee", price: 450000, image: "/placeholder" }
    ],
    socialProofImages: [
      { id: "u3", imageUrl: "/placeholder", user: "@techwear_daily" }
    ]
  },
  {
    id: "3",
    name: "Nocturnal Hoodie",
    price: 750000,
    category: "Hoodies",
    collection: "Archive",
    fit: "Oversized",
    colorPalette: "Monochrome",
    image: "/placeholder",
    isNew: true,
    badges: ["Limited"],
    sizes: [
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: false }
    ],
    colors: [
      { name: "Black", hex: "#000000" }
    ]
  },
  {
    id: "4",
    name: "Stealth Bomber Jacket",
    price: 1250000,
    category: "Jackets",
    collection: "Collaboration",
    fit: "Regular",
    colorPalette: "Bold Colors",
    image: "/placeholder",
    badges: ["Best Seller"],
    sizes: [
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true }
    ],
    colors: [
      { name: "Midnight Blue", hex: "#191970" },
      { name: "Black", hex: "#000000" }
    ]
  },
  {
    id: "5",
    name: "Urban Cap",
    price: 250000,
    category: "Accessories",
    collection: "SS24",
    fit: "Regular",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "OS", available: true }
    ],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#000080" }
    ]
  },
  {
    id: "6",
    name: "Structure Denim",
    price: 650000,
    category: "Pants",
    collection: "AW24",
    fit: "Slim",
    colorPalette: "Earth Tones",
    image: "/placeholder",
    badges: ["New"],
    sizes: [
      { label: "30", available: true },
      { label: "32", available: false },
      { label: "34", available: true }
    ],
    colors: [
      { name: "Washed Blue", hex: "#87CEEB" }
    ]
  }
,
  {
    id: "100",
    name: "Hoodie Boxy Oversize KISSABLE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "101",
    name: "Hoodie Boxy Oversize SAMPOER",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "102",
    name: "Hoodie Boxy Oversize Powerfull",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "103",
    name: "Hoodie Boxy Oversize Balance",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "104",
    name: "Hoodie Boxy Oversize Tombstone",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "105",
    name: "Hoodie Boxy Oversize Salbatic",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "106",
    name: "Hoodie Boxy Oversize LIPS",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "107",
    name: "Hoodie Boxy Oversize Town",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "108",
    name: "Hoodie Boxy Oversize DISAPPOINTED",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "109",
    name: "Hoodie Boxy Oversize Party",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "110",
    name: "Hoodie Boxy Oversize Lotus",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "111",
    name: "Hoodie Boxy Oversize Legend",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "112",
    name: "Hoodie Boxy Oversize SxX",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "113",
    name: "Hoodie Boxy Oversize MMXXV",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "114",
    name: "Hoodie Boxy Oversize Hallows",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "115",
    name: "Hoodie Boxy Oversize Culture",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "116",
    name: "Hoodie Boxy Oversize SNUGGLE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "117",
    name: "Hoodie Boxy Oversize Super",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "118",
    name: "Hoodie Boxy Oversize Habbit",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "119",
    name: "Hoodie Boxy Oversize Postcard",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "120",
    name: "Hoodie Boxy Oversize WAITING FAITHFULLY",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "121",
    name: "Hoodie Boxy Oversize THREE SPARKLE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "122",
    name: "Hoodie Boxy Oversize Control",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "123",
    name: "Hoodie Boxy Oversize IMPACT WHITE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "124",
    name: "Hoodie Boxy Oversize Never Die",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "125",
    name: "Hoodie Boxy Oversize Phantom",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "126",
    name: "Hoodie Boxy Oversize Devil",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "127",
    name: "Hoodie Boxy Oversize Mystic",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "128",
    name: "Hoodie Boxy Oversize Candle",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "129",
    name: "Hoodie Boxy Oversize Spooky",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "130",
    name: "Hoodie Boxy Oversize Skeleton",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "131",
    name: "Hoodie Boxy Oversize Sound",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "132",
    name: "Hoodie Boxy Oversize Project",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "133",
    name: "Hoodie Boxy Oversize Love",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "134",
    name: "Hoodie Boxy Oversize Playlist",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "135",
    name: "Hoodie Boxy Oversize COQUETTE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "136",
    name: "Hoodie Boxy Oversize With God",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "137",
    name: "Hoodie Boxy Oversize Sweety",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "138",
    name: "Hoodie Boxy Oversize Pei",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "139",
    name: "Hoodie Boxy Oversize Pinkstar",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "140",
    name: "Hoodie Boxy Oversize CHALLENGE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "141",
    name: "Hoodie Boxy Oversize Emerald",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "142",
    name: "Hoodie Boxy Oversize HOPE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "143",
    name: "Hoodie Boxy Oversize Hoping",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "144",
    name: "Hoodie Boxy Oversize Sweetness",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "145",
    name: "Hoodie Boxy Oversize Authentic",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "146",
    name: "Hoodie Boxy Oversize NEWEST",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "147",
    name: "Hoodie Boxy Oversize STAR PLANET",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "148",
    name: "Hoodie Boxy Oversize One Love",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "149",
    name: "Hoodie Boxy Oversize BUTTERFLY",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "150",
    name: "Hoodie Boxy Oversize SHADOWS",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "151",
    name: "Hoodie Boxy Oversize World",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "152",
    name: "Hoodie Boxy Oversize SOUL",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "153",
    name: "Hoodie Boxy Oversize Bodysure",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "154",
    name: "Hoodie Boxy Oversize PASSIONATE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "155",
    name: "Hoodie Boxy Oversize Boyskate",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "156",
    name: "Hoodie Boxy Oversize Findway",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "157",
    name: "Hoodie Boxy Oversize CROWN DUST",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "158",
    name: "Hoodie Boxy Oversize Smile",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "159",
    name: "Hoodie Boxy Oversize JAPAN BLACK",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "160",
    name: "Hoodie Boxy Oversize METAL",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "161",
    name: "Hoodie Boxy Oversize THREE STAR",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "162",
    name: "Hoodie Boxy Oversize Kiss",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "163",
    name: "Hoodie Boxy Oversize Someday Star",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "164",
    name: "Hoodie Boxy Oversize DEBUL",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "165",
    name: "Hoodie Boxy Oversize Mother",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "166",
    name: "Hoodie Boxy Oversize Planet",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "167",
    name: "Hoodie Boxy Oversize Butterfly",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "168",
    name: "Hoodie Boxy Oversize It' Okey",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "169",
    name: "Hoodie Boxy Oversize Unchpazz",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "170",
    name: "Hoodie Boxy Oversize World",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "171",
    name: "Hoodie Boxy Oversize Sparkle",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "172",
    name: "Hoodie Boxy Oversize Rissing",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "173",
    name: "Hoodie Boxy Oversize TWO STAR",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "174",
    name: "Hoodie Boxy Oversize Love",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "175",
    name: "Hoodie Boxy Oversize Believe",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "176",
    name: "Hoodie Boxy Oversize Be Happy",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "177",
    name: "Hoodie Boxy Oversize Trust",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "178",
    name: "Hoodie Boxy Oversize Project",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "179",
    name: "Hoodie Boxy Oversize EXPERIENCE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "180",
    name: "Hoodie Boxy Oversize FLEX",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "181",
    name: "Hoodie Boxy Oversize Decides",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "182",
    name: "Hoodie Boxy Oversize MULTIFACETED",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "183",
    name: "Hoodie Boxy Oversize EMOTION",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "184",
    name: "Hoodie Boxy Oversize IMPACT",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "185",
    name: "Hoodie Boxy Oversize Bad Day",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "186",
    name: "Hoodie Boxy Oversize Colour",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "187",
    name: "Hoodie Boxy Oversize Aura",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "188",
    name: "Hoodie Boxy Oversize Journey",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "189",
    name: "Hoodie Boxy Oversize Remember",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "190",
    name: "Hoodie Boxy Oversize Spirit",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "191",
    name: "Hoodie Boxy Oversize About Me",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "192",
    name: "Hoodie Boxy Oversize JAPAN WHITE",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "193",
    name: "Hoodie Boxy Oversize ALWAYS",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "194",
    name: "Hoodie Boxy Oversize World",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "195",
    name: "Hoodie Boxy Oversize THE GIRLS",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "196",
    name: "Hoodie Boxy Oversize About Me",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "197",
    name: "Hoodie Boxy Oversize Stories",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "198",
    name: "Hoodie Boxy Oversize Not Okay",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "199",
    name: "Hoodie Boxy Oversize Classic",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "200",
    name: "Hoodie Boxy Oversize Wild",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "201",
    name: "Hoodie Boxy Oversize Fire",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "202",
    name: "Hoodie Boxy Oversize Goldstar",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "203",
    name: "Hoodie Boxy Oversize Thuglife",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "204",
    name: "Hoodie Boxy Oversize Feels",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "205",
    name: "Hoodie Boxy Oversize Villa",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "206",
    name: "Hoodie Boxy Oversize Creative",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "207",
    name: "Hoodie Boxy Oversize World",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "208",
    name: "Hoodie Boxy Oversize Cyberg",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "209",
    name: "Hoodie Boxy Oversize Heart",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "210",
    name: "Hoodie Boxy Oversize Choice",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },
  {
    id: "211",
    name: "Hoodie Boxy Oversize Blessing",
    price: 139900,
    category: "Hoodies",
    collection: "Urban Core",
    fit: "Boxy Oversize",
    colorPalette: "Monochrome",
    image: "/placeholder",
    sizes: [
      { label: "S", available: true, stock: 50 },
      { label: "M", available: true, stock: 50 },
      { label: "L", available: true, stock: 50 },
      { label: "XL", available: true, stock: 50 },
    ],
    colors: [
      { name: "Black", hex: "#000000" },
    ],
    isNew: true
  },];

export interface LookbookItem {
  id: string;
  title: string;
  image: string;
  items: {
    productId: string;
    x: number; // Percentage X position
    y: number; // Percentage Y position
  }[];
}

export const lookbookData: LookbookItem[] = [
  {
    id: "look-1",
    title: "Concrete Jungle Walker",
    image: "/placeholder",
    items: [
      { productId: "1", x: 45, y: 35 },
      { productId: "6", x: 50, y: 70 }
    ]
  },
  {
    id: "look-2",
    title: "Night Shift",
    image: "/placeholder",
    items: [
      { productId: "3", x: 40, y: 40 },
      { productId: "2", x: 55, y: 75 }
    ]
  },
   {
    id: "look-3",
    title: "Urban Explorer",
    image: "/placeholder",
    items: [
      { productId: "4", x: 50, y: 45 },
      { productId: "5", x: 45, y: 15 }
    ]
  }
];
