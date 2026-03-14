export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  colorways: string[];
  gender: "Men" | "Women" | "Kids" | "Unisex";
  sport: string;
  image: string;
  gallery: string[];
  badges?: string[];
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Air Max DN Pulse",
    slug: "air-max-dn-pulse",
    price: 189,
    description: "Dynamic cushioning with a futuristic DN chamber system built for all-day energy.",
    category: "Air Max",
    colorways: ["Volt", "Black", "Cool Grey"],
    gender: "Men",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    ],
    badges: ["New", "Energy Return"],
  },
  {
    id: "p2",
    name: "Jordan 1 High 'Neon Circuit'",
    slug: "jordan-1-high-neon-circuit",
    price: 210,
    description: "Iconic Jordan 1 silhouette recharged with volt accents and premium leather.",
    category: "Jordan",
    colorways: ["Black", "Volt", "White"],
    gender: "Unisex",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    ],
    badges: ["Limited"],
  },
  {
    id: "p3",
    name: "Pegasus Turbo X",
    slug: "pegasus-turbo-x",
    price: 170,
    description: "Lightweight racing foam with a responsive, propulsive ride.",
    category: "Running",
    colorways: ["White", "Sport Red", "Black"],
    gender: "Women",
    sport: "Running",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
    ],
    badges: ["Fast"],
  },
  {
    id: "p4",
    name: "Metcon Forge 9",
    slug: "metcon-forge-9",
    price: 150,
    description: "Stability and grip for high-intensity training and heavy lifts.",
    category: "Training",
    colorways: ["Black", "Cool Grey", "Volt"],
    gender: "Men",
    sport: "Training",
    image:
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p5",
    name: "Zoom Freak Nova",
    slug: "zoom-freak-nova",
    price: 135,
    description: "Explosive lateral support and a responsive Zoom Air forefoot.",
    category: "Basketball",
    colorways: ["Black", "Volt", "Sport Red"],
    gender: "Men",
    sport: "Basketball",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p6",
    name: "Air Force 1 Luxe 'Nocturne'",
    slug: "air-force-1-luxe-nocturne",
    price: 140,
    description: "Classic AF1 with elevated materials and a dark, futuristic finish.",
    category: "Lifestyle",
    colorways: ["Black", "Cool Grey"],
    gender: "Women",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p7",
    name: "React Vision Flyknit",
    slug: "react-vision-flyknit",
    price: 160,
    description: "Adaptive Flyknit upper with plush React foam for ultralight motion.",
    category: "Running",
    colorways: ["White", "Volt", "Cool Grey"],
    gender: "Unisex",
    sport: "Running",
    image:
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p8",
    name: "Jordan 4 Retro 'Infra'",
    slug: "jordan-4-retro-infra",
    price: 225,
    description: "Heritage court lines with bold infra-red energy and premium suede.",
    category: "Jordan",
    colorways: ["Black", "Sport Red", "Grey"],
    gender: "Men",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
    ],
    badges: ["SNKRS"],
  },
  {
    id: "p9",
    name: "VaporFly Pro 3",
    slug: "vaporfly-pro-3",
    price: 250,
    description: "Race-day carbon plate with featherweight ZoomX foam.",
    category: "Running",
    colorways: ["White", "Volt", "Black"],
    gender: "Unisex",
    sport: "Running",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    ],
    badges: ["Race"],
  },
  {
    id: "p10",
    name: "SB Dunk 'Neon Alley'",
    slug: "sb-dunk-neon-alley",
    price: 135,
    description: "Skate staple updated with volt suede, plush padding, and grip.",
    category: "SB",
    colorways: ["Volt", "Black"],
    gender: "Unisex",
    sport: "Skateboarding",
    image:
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p11",
    name: "Tech Fleece Set 'Glide'",
    slug: "tech-fleece-set-glide",
    price: 180,
    description: "Lightweight warmth with a sleek, tailored silhouette.",
    category: "Apparel",
    colorways: ["Cool Grey", "Black"],
    gender: "Men",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p12",
    name: "AeroSwift Speed Kit",
    slug: "aeroswift-speed-kit",
    price: 120,
    description: "Breathable race-ready apparel with precision stretch.",
    category: "Apparel",
    colorways: ["Sport Red", "White"],
    gender: "Women",
    sport: "Running",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p13",
    name: "InfinityRN 5",
    slug: "infinityrn-5",
    price: 175,
    description: "Stable, soft cushioning with a wider base for everyday miles.",
    category: "Running",
    colorways: ["Black", "Volt"],
    gender: "Women",
    sport: "Running",
    image:
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p14",
    name: "Air Zoom GT Cut 4",
    slug: "air-zoom-gt-cut-4",
    price: 185,
    description: "Speed-focused cushioning and aggressive traction for quick cuts.",
    category: "Basketball",
    colorways: ["White", "Black", "Volt"],
    gender: "Men",
    sport: "Basketball",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p15",
    name: "Cortez Retro OG",
    slug: "cortez-retro-og",
    price: 95,
    description: "Vintage runner vibes with a modernized, plush midsole.",
    category: "Lifestyle",
    colorways: ["White", "Sport Red"],
    gender: "Unisex",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "p16",
    name: "Air Rift Flow",
    slug: "air-rift-flow",
    price: 110,
    description: "Split-toe comfort with breathable mesh and modern styling.",
    category: "Lifestyle",
    colorways: ["Cool Grey", "Volt"],
    gender: "Women",
    sport: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
    ],
  },
];

export const featuredProducts = products.slice(0, 8);

export const categories = [
  {
    title: "Men",
    subtitle: "Performance essentials",
    image:
      "https://images.unsplash.com/photo-1519744346363-73e0ff0c4c20?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Women",
    subtitle: "Next-level style",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Kids",
    subtitle: "Future legends",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Running",
    subtitle: "Race day ready",
    image:
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Basketball",
    subtitle: "Flight to the rim",
    image:
      "https://images.unsplash.com/photo-1519861399456-7d2729653e1f?auto=format&fit=crop&w=1200&q=80",
  },
];

export const iconicStyles = [
  "Air Max",
  "Jordan",
  "Dunk",
  "Air Force 1",
  "Pegasus",
  "Cortez",
  "Metcon",
  "VaporFly",
];

export const valueStats = [
  { label: "Athletes Supported", value: "1.2M+" },
  { label: "Energy Return", value: "87%" },
  { label: "Global Drops", value: "420+" },
  { label: "Sustainable Materials", value: "73%" },
];

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
