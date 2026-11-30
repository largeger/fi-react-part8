import type { CategoryFilter, NewProduct, Product, Review } from "../../../shared/types/product";

let products: Product[] = [
  {
    id: 1,
    name: "Espresso-Tastatur",
    description: "Mechanische Tastatur für wache Code-Sessions mit taktilen Brown Switches und Espresso-Keycaps.",
    price: 89.9,
    category: "Schreibtisch",
    emoji: "⌨️",
    stock: 12,
    reviews: [
      {
        id: "rev-1",
        productId: 1,
        author: "MaxDev",
        rating: 5,
        comment: "Beste Tastatur für lange Refactorings! Tolles Tippgefühl.",
        date: "12.11.2026",
      },
    ],
  },
  {
    id: 2,
    name: "Debugging-Bohnen",
    description: "Spezialitätenkaffee für die letzte Fehlersuche am Freitagnachmittag. Dunkel und fokussierend.",
    price: 14.5,
    category: "Kaffee",
    emoji: "☕",
    stock: 45,
    reviews: [
      {
        id: "rev-2",
        productId: 2,
        author: "SarahFrontend",
        rating: 5,
        comment: "Rettet jeden Release-Day. Schön cremig und säurearm.",
        date: "14.11.2026",
      },
    ],
  },
  {
    id: 3,
    name: "Meeting-Magnet",
    description: "Macht Meetings leider nicht kürzer, hält aber Notizen zuverlässig am Whiteboard fest.",
    price: 4.2,
    category: "Kurioses",
    emoji: "🧲",
    stock: 30,
    reviews: [],
  },
  {
    id: 4,
    name: "Code-Review-Becher",
    description: "Für konstruktive PR-Kommentare, warme Heißgetränke und entspannte Kaffeepausen.",
    price: 12.5,
    category: "Kaffee",
    emoji: "🥤",
    stock: 20,
    reviews: [
      {
        id: "rev-3",
        productId: 4,
        author: "TechLeadTom",
        rating: 4,
        comment: "Liegt gut in der Hand, hält Kaffee angenehm lange warm.",
        date: "10.11.2026",
      },
    ],
  },
  {
    id: 5,
    name: "Ergonomischer Kaktus",
    description: "Stacheliges Feedback für deinen Schreibtisch. Pflegeleicht und immer gesprächsbereit.",
    price: 19.99,
    category: "Schreibtisch",
    emoji: "🌵",
    stock: 8,
    reviews: [],
  },
];

// Asynchroner Datenabruf auf dem Server (ohne Client-side useEffect nötig!)
export async function fetchProducts(category?: CategoryFilter): Promise<Product[]> {
  // Künstliche Latenz (300ms) simuliert DB-Query
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (!category || category === "Alle") {
    return products.map((p) => ({ ...p }));
  }
  return products.filter((p) => p.category === category).map((p) => ({ ...p }));
}

export async function fetchProductById(id: number): Promise<Product | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const product = products.find((p) => p.id === id);
  return product ? { ...product } : undefined;
}

export async function saveReview(review: Review): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const product = products.find((p) => p.id === review.productId);
  if (product) {
    if (!product.reviews) {
      product.reviews = [];
    }
    product.reviews.unshift(review);
  }
}

export async function createProduct(input: NewProduct): Promise<Product> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const created: Product = {
    ...input,
    id: Math.max(0, ...products.map((p) => p.id)) + 1,
    stock: 10,
    reviews: [],
  };
  products = [...products, created];
  return { ...created };
}
