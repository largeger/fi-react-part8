// Zentrale Typen halten API, UI und Warenkorb konsistent (wie in Modul 06 & 07).
export type Category = "Kaffee" | "Schreibtisch" | "Kurioses";
export type CategoryFilter = "Alle" | Category;

export interface Review {
  id: string;
  productId: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  emoji: string;
  stock?: number;
  reviews?: Review[];
};

// Die ID vergibt die API erst beim Anlegen.
export type NewProduct = Omit<Product, "id">;
