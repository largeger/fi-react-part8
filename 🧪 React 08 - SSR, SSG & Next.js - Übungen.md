---
tags:
  - react
  - nextjs
  - ssr
  - ssg
  - rsc
  - mui
  - uebungen
  - mini-training
---

# 🧪 Übungen Modul 08: SSR, SSG & Next.js (Pixel & Bohne)

> Alle Übungen führen das bestehende Projekt **Pixel & Bohne** aus Teil 06 (MUI & Architektur) und Teil 07 (Testing) nahtlos in den Next.js App Router über. Wechsle in den Projektordner (`cd demo-projekte/08`), führe `npm install` aus und starte den Server mit `npm run dev`.

---

## 🟢 Level 1: Grundlagen Next.js & Server Components

### 🟢 Übung 1: Layout & Statische About-Page mit SEO-Metadata

#### Kontext
Das Projekt *Pixel & Bohne* benötigt eine suchmaschinenoptimierte "Über uns"-Seite (`/about`), die die Philosophie (Kaffee & Code) beschreibt. Das Root-Layout (`app/layout.tsx`) soll zudem die bestehende MUI `AppBar` und `ThemeRegistry` über alle Unterseiten hinweg bereitstellen.

#### Aufgaben
1. Öffne `app/about/page.tsx`.
2. Exportiere ein statisches `metadata`-Objekt vom Typ `Metadata` mit `title` ("Über uns | pixel & bohne") und passender `description`.
3. Ergänze die Server Component `AboutPage`, die mit MUI `Container`, `Typography` und `Paper` das Leitmotiv und die drei Säulen (Hardware, Röstkaffee, Next.js Power) darstellt.
4. Verlinke in der NavBar (`src/shared/components/Navbar.tsx`) auf `/about`.

#### Vorlage
```tsx
// app/about/page.tsx
import type { Metadata } from "next";
import { Container, Typography, Paper } from "@mui/material";

export const metadata: Metadata = {
  // ??? title & description ergänzen
};

export default function AboutPage() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Überschrift & Philosophie */}
    </Container>
  );
}
```

---

### 🟢 Übung 2: Asynchroner Server Component Datenabruf & Streaming

#### Kontext
In den vorigen Modulen wurden die Produkte clientseitig via TanStack Query geladen. In Next.js Server Components können Daten direkt asynchron auf dem Server geladen werden (`await fetchProducts()`). Während der Ladezeit streamt Next.js automatisch eine Skeleton-UI (`loading.tsx`).

#### Aufgaben
1. Untersuche `src/features/products/api/productsApi.ts`. Die Funktion `fetchProducts(category)` liefert die 5 bekannten Produkte (Espresso-Tastatur, Debugging-Bohnen etc.).
2. Mache `app/products/page.tsx` zu einer `async function ProductsPage()`.
3. Rufe `const products = await fetchProducts("Alle");` direkt im Komponentenkörper ab und rendere die Produkte mit der MUI `ProductCard`.
4. Erstelle im selben Ordner `loading.tsx` mit passenden MUI `<Skeleton />` Platzhaltern für die Ladezeit der Produkte.

#### Vorlage / Spoiler
```tsx
// app/products/page.tsx
import { fetchProducts } from "@/src/features/products/api/productsApi";
import { ProductCard } from "@/src/features/products/components/ProductCard";
import { Container, Grid, Typography } from "@mui/material";

export default async function ProductsPage() {
  // Hier der simulierte API Aufruf:
  const products = await fetchProducts("Alle");

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom>
        Fundstücke im Shop
      </Typography>
      <Grid container spacing={3}>
          {/* hier die products mappen und mit ProductCard rendern */}
      </Grid>
    </Container>
  );
}
```

---

## 🟡 Level 2: Interaktion & Client Boundaries

### 🟡 Übung 3: Client Boundary – Interaktiver Kategorie-Filter

#### Kontext
Server Components können keine DOM-Events (`onChange`, `onClick`) ausführen. Um die Produkte nach den bekannten Kategorien (*Alle*, *Kaffee*, *Schreibtisch*, *Kurioses*) zu filtern, soll eine Client Component (`"use client"`) mit MUI `ToggleButtonGroup` erstellt werden, die URL Search Params (`?category=Kaffee`) synchronisiert.

#### Aufgaben
1. Erstelle die Komponente `app/products/CategoryFilter.tsx` mit `"use client";`.
2. Verwende `useRouter` und `useSearchParams` aus `next/navigation`.
3. Beim Klick auf eine Kategorie aktualisiert `router.push('/products?category=' + cat)` die URL.
4. Werte in `app/products/page.tsx` die Page-Prop `searchParams` aus und übergib die gewählte Kategorie an `fetchProducts(category)`.

#### Vorlage
```tsx
// app/products/CategoryFilter.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "Alle";

  const handleChange = (_e: any, val: string | null) => {
    // URL via router.push aktualisieren
  };

  return (
    <ToggleButtonGroup value={currentCategory} exclusive onChange={handleChange}>
      {/* Buttons für Alle, Kaffee, Schreibtisch, Kurioses */}
    </ToggleButtonGroup>
  );
}
```

---

### 🟡 Übung 4: Hydration-Safe Zustand Cart

#### Kontext
Der vertraute Zustand-Store `useCartStore` aus Modul 06/07 soll auch in Next.js für den Warenkorb genutzt werden. Greift eine Client Component sofort beim Server-Render auf Store-Werte zu, die sich von Server und Client unterscheiden, meldet React einen *Hydration Mismatch*.

#### Aufgaben
1. Öffne `src/features/cart/components/CartBadge.tsx`.
2. Binde `useCartStore` ein und berechne die Gesamtzahl der Artikel mit `calculateCart(items)`.
3. Verhindere Hydration-Mismatches durch einen `isMounted`-State, der erst im `useEffect` auf `true` gesetzt wird.
4. Zeige vor dem Mounten `badgeContent={0}` an.

#### Vorlage / Spoiler
```tsx
// src/features/cart/components/CartBadge.tsx
"use client";

import { useState, useEffect } from "react";
import { Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { calculateCart, useCartStore } from "../store/cartStore";

export function CartBadge() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const { totalItems } = calculateCart(items);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <IconButton color="inherit">
      <Badge badgeContent={!mounted ? 0 : totalItems} color="secondary">
        <ShoppingCartIcon />
      </Badge>
    </IconButton>
  );
}
```

---

## 🔴 Level 3: Dynamische Routen, SSG & Metadata

### 🔴 Übung 5: Dynamische Produktseite mit SSG (`generateStaticParams`) & Open Graph

#### Kontext
Für die 5 Produkte aus `productsApi.ts` soll eine dynamische Detailseite unter `/products/[id]` erstellt werden. Um optimale Ladezeiten und Social-Media-Vorschauen zu gewährleisten, sollen alle 5 Seiten zur Build-Zeit statisch vorberechnet werden (**SSG**) und dynamische Open-Graph-Metadaten erhalten.

#### Aufgaben
1. Erstelle die Route `app/products/[id]/page.tsx`.
2. Implementiere `generateStaticParams()`, um die IDs 1 bis 5 vorzuberechnen.
3. Implementiere `generateMetadata({ params })` mit Produkttitel, Emoji und Beschreibung.
4. Fange ungültige IDs mit `notFound()` aus `next/navigation` ab.
5. Optional: Erstelle eine passende `loading.tsx` für die ProductDetailPage (ansonsten wird die vorhin erstellte von der `ProductsPage` genutzt)

#### Vorlage
```tsx
// app/products/[id]/page.tsx
import { fetchProductById, fetchProducts } from "@/src/features/products/api/productsApi";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const products = await fetchProducts("Alle");
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProductById(Number(id));
  if (!product) return { title: "Produkt nicht gefunden" };

  return {
    title: `${product.emoji} ${product.name} | pixel & bohne`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await fetchProductById(Number(id));
  if (!product) notFound();

  return (
    <main>
      <h1>{product.emoji} {product.name}</h1>
      <p>{product.description}</p>
    </main>
  );
}
```

---

### 🔴 Übung 6: Server Action mit Cache Revalidation (`revalidatePath`)

#### Kontext
Kunden sollen auf der Produktseite Erfahrungsberichte abgeben können. Anstatt eines API-Endpunkts soll eine Next.js **Server Action** (`"use server"`) verwendet werden, die die Formulardaten entgegennimmt, in der simulierten DB speichert und den Cache der Route mit `revalidatePath` invalidiert.

#### Aufgaben
1. Erstelle `app/actions/productActions.ts` mit `"use server";`.
2. Implementiere `addReviewAction(formData: FormData): Promise<void>`.
3. Speichere das Review via `saveReview(...)`.
4. Rufe `revalidatePath("/products/" + productId)` auf, damit Next.js die Detailseite serverseitig aktualisiert.

#### Vorlage
```tsx
// app/actions/productActions.ts
"use server";

import { revalidatePath } from "next/cache";
import { saveReview } from "@/src/features/products/api/productsApi";

export async function addReviewAction(formData: FormData): Promise<void> {
  const productId = Number(formData.get("productId"));
  const author = formData.get("author") as string;
  const rating = Number(formData.get("rating"));
  const comment = formData.get("comment") as string;

  await saveReview({
    id: `rev-${Date.now()}`,
    productId,
    author,
    rating,
    comment,
    date: new Date().toLocaleDateString("de-DE"),
  });

  revalidatePath(`/products/${productId}`);
}
```
