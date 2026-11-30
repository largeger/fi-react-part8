# Pixel & Bohne – Next.js App Router & Server Components (Demo 08)

Live-Demo-Projekt für **Modul 08: Server-Side Rendering (SSR), Static Site Generation (SSG) & Next.js**.

Das Projekt führt die Kaffeerösterei & Dev-Goodies **Pixel & Bohne** aus den vorigen Trainingsmodulen (Teil 06: MUI & Architektur, Teil 07: Testing) als moderne Next.js-Anwendung fort:
- **Design & UI:** Material UI (MUI) mit dem etablierten Theme (Slate-800, Cyan-500, Inter) über `@mui/material-nextjs`.
- **Domain-Modelle:** Produkte 1–5 (`Espresso-Tastatur` ⌨️, `Debugging-Bohnen` ☕, `Meeting-Magnet` 🧲, `Code-Review-Becher` 🥤, `Ergonomischer Kaktus` 🌵) und Kategorien (*Kaffee*, *Schreibtisch*, *Kurioses*).
- **State-Management:** Etablierter Zustand-Store (`useCartStore`, `calculateCart`, `applyDiscount`), hydrationssicher mit `mounted`-Pattern eingebunden.

---

## 🚀 Schnellstart

```bash
cd demo-projekte/08
npm install
npm run dev
```

Die Anwendung startet unter: [http://localhost:3000](http://localhost:3000)

### Production Build & SSG Prüfung
```bash
npm run build
npm start
```
Beim Build-Prozess (`npm run build`) sieht man in der Next.js CLI die Symbole:
- `○ (Static)`: Statisch zur Build-Zeit gerendert (Home, About, Cart)
- `● (SSG)`: Vorberechnete dynamische Routen via `generateStaticParams` (`/products/1` bis `/products/5`)
- `ƒ (Dynamic)`: Serverseitig dynamisch bei jedem Request berechnet (`/products` mit Kategorie-Filter)

---

## 📁 Ordnerstruktur

```text
fi-react-part8/
├── app/                               # Next.js App Router Verzeichnis
│   ├── layout.tsx                     # Root-Layout mit ThemeRegistry & Navbar
│   ├── page.tsx                       # Startseite (Hero-Banner & Highlights)
│   ├── globals.css                    # Globale CSS-Styles
│   ├── about/
│   │   └── page.tsx                   # [Übung 1] Statische Über-uns-Seite mit SEO-Metadata
│   ├── actions/
│   │   └── productActions.ts          # [Übung 6] Server Action für Kunden-Reviews ("use server", revalidatePath)
│   ├── cart/
│   │   └── page.tsx                   # Warenkorb-Übersicht (Client Component)
│   └── products/
│       ├── page.tsx                   # [Übung 2 & 3] Server Component Datenabruf & Filterung
│       ├── loading.tsx                # [Übung 2] Streaming Skeleton UI
│       ├── CategoryFilter.tsx         # [Übung 3] Interaktive Filterleiste mit URL Search Params ("use client")
│       └── [id]/
│           ├── page.tsx               # [Übung 5] Dynamische Detailseite mit SSG & Open Graph
│           ├── loading.tsx            # Streaming Skeleton UI für Produktdetails
│           ├── AddToCartButton.tsx    # Client Component Button ("+ Warenkorb")
│           └── ReviewSection.tsx      # Formular für Server-Action-Reviews
│
├── src/                               # Fachliche Feature- & Shared-Module (Architektur aus Teil 06/07)
│   ├── features/
│   │   ├── cart/
│   │   │   ├── components/
│   │   │   │   ├── CartBadge.tsx      # [Übung 4] Hydrationssichere Warenkorb-Badge (MUI + Zustand)
│   │   │   │   └── CartDrawer.tsx     # Slide-In Warenkorb Drawer
│   │   │   └── store/
│   │   │       └── cartStore.ts       # Zustand Store & Warenkorb-Berechnungen
│   │   └── products/
│   │       ├── api/
│   │       │   └── productsApi.ts     # Asynchrone Mock-API für Produkte & Reviews
│   │       └── components/
│   │           └── ProductCard.tsx    # MUI Produktkarte ("use client")
│   └── shared/
│       ├── components/
│       │   └── Navbar.tsx             # MUI AppBar & Navigation ("use client")
│       ├── theme/
│       │   ├── muiTheme.ts            # MUI Theme Definition (Farben, Typografie)
│       │   └── ThemeRegistry.tsx      # MUI Next.js Cache & Theme Provider
│       └── types/
│           └── product.ts             # TypeScript Typen (Product, Review, Category)
│
├── 🧪 React 08 - SSR, SSG & Next.js - Übungen.md # Detaillierte Übungsbeschreibungen
└── README.md                          # Projektdokumentation & Leitfaden
```

---

## 🧪 Übungsübersicht & Datei-Zuordnung

Die Aufgaben aus `🧪 React 08 - SSR, SSG & Next.js - Übungen.md` verteilen sich wie folgt auf die Projektdateien.

> **Branches:**
> - `main`: Ausgangszustand für Teilnehmer mit `// TODO (Übung X)` Markierungen
> - `solution`: Vollständig implementierte Musterlösungen

| Übung | Thema & enthaltene Elemente | Relevante Dateien |
| :--- | :--- | :--- |
| **Übung 1** | **Layout & Statische About-Page mit SEO-Metadata**<br>• Statisches `metadata`-Objekt (`title`, `description`)<br>• Server Component `AboutPage` mit MUI `Container`, `Typography`, `Paper`<br>• Leitmotiv & 3 Säulen (Hardware, Kaffee, Next.js Power)<br>• Navigation Link auf `/about` | • `app/about/page.tsx`<br>• `src/shared/components/Navbar.tsx` |
| **Übung 2** | **Asynchroner Server Component Datenabruf & Streaming**<br>• Direkter serverseitiger Datenabruf (`await fetchProducts("Alle")`)<br>• Dynamisches Rendering der `ProductCard`-Komponenten im MUI `Grid`<br>• Streaming Skeleton UI (`loading.tsx`) mit MUI `<Skeleton />` | • `app/products/page.tsx`<br>• `app/products/loading.tsx`<br>• `src/features/products/api/productsApi.ts` |
| **Übung 3** | **Client Boundary – Interaktiver Kategorie-Filter**<br>• Client Component (`"use client"`) mit MUI `ToggleButtonGroup`<br>• `useRouter()` und `useSearchParams()` für Query Params (`?category=...`)<br>• Übergabe der gewählten Kategorie an `fetchProducts(category)` via `searchParams`-Page-Prop | • `app/products/CategoryFilter.tsx`<br>• `app/products/page.tsx` |
| **Übung 4** | **Hydration-Safe Zustand Cart**<br>• Einbindung des Zustand Stores `useCartStore` & `calculateCart`<br>• Verhinderung von React Hydration Mismatches via `mounted`-State im `useEffect`<br>• Fallback `badgeContent={0}` vor Client-Mounting | • `src/features/cart/components/CartBadge.tsx`<br>• `src/features/cart/store/cartStore.ts` |
| **Übung 5** | **Dynamische Detailseite mit SSG & Open Graph**<br>• Statische Seitengenerierung mit `generateStaticParams()` für IDs 1–5<br>• Dynamische SEO & Social-Media-Tags via `generateMetadata({ params })`<br>• Abfangen ungültiger IDs mittels `notFound()` aus `next/navigation` | • `app/products/[id]/page.tsx` |
| **Übung 6** | **Server Action mit Cache Revalidation**<br>• Server Action `addReviewAction(formData)` mit `"use server"`<br>• Direkte Bindung im Formular (`action={addReviewAction}`)<br>• Serverseitige Cache-Invalidierung via `revalidatePath("/products/" + id)` | • `app/actions/productActions.ts`<br>• `app/products/[id]/ReviewSection.tsx` |

---

## ☕ Gezeigte Architektur & Features

| Konzept | Datei | Erklärung |
| :--- | :--- | :--- |
| **Root Layout & ThemeRegistry** | `app/layout.tsx` & `src/shared/theme/ThemeRegistry.tsx` | MUI Emotion Cache Provider & `ThemeProvider` ohne CSS FOUC. |
| **SEO & Static Metadata** | `app/about/page.tsx` | Statische Seite mit `export const metadata: Metadata` zur Build-Zeit. |
| **Server Component Fetching** | `app/products/page.tsx` | Direkter serverseitiger Datenabruf (`await fetchProducts(category)`) ohne `useEffect`. |
| **Streaming & Suspense** | `app/products/loading.tsx` | Automatisches Streaming von MUI Skeleton Cards bei Latenz. |
| **Client Boundary (Interaktion)** | `app/products/CategoryFilter.tsx` | `"use client"` Komponente mit MUI `ToggleButtonGroup`, die URL Search Params manipuliert. |
| **Hydration-Safe Zustand Cart** | `src/features/cart/components/CartBadge.tsx` | Zustand-Store `useCartStore`, abgesichert gegen Hydration Mismatches (`mounted`-State). |
| **SSG & Open Graph Tags** | `app/products/[id]/page.tsx` | `generateStaticParams()` für Pre-Rendering der IDs 1–5 + `generateMetadata()` für Social Previews. |
| **Server Actions & Revalidation** | `app/actions/productActions.ts` | Serverseitige Mutation via `"use server"` mit `revalidatePath()`. |

---

## 🎓 Leitfaden für Trainer (Live-Coding Flow)

1. **Evolution statt Neuentwicklung:** Den Teilnehmern zeigen, dass ihre bekannten Komponenten, Typen und das MUI-Theme aus Teil 06/07 weiterverwendet werden.
2. **MUI im Next.js App Router:** Erklären, wie `ThemeRegistry.tsx` mit `AppRouterCacheProvider` dafür sorgt, dass MUI-Styles bereits serverseitig in das HTML gestreamt werden.
3. **Server vs. Client Components:** Zeigen, dass `console.log()` in `app/products/page.tsx` nur auf dem Server läuft und die Daten serverseitig geladen werden, während `ProductCard.tsx` und `CategoryFilter.tsx` als interaktive Client Components fungieren.
4. **Hydration Mismatch mit Zustand:** Zeigen, warum der Zustand-Warenkorb im Header mit `isMounted` initialisiert werden muss, um Server/Client-Diskrepanzen zu verhindern.
5. **SSG & SEO:** `npm run build` ausführen und zeigen, wie Next.js alle 5 Produktseiten als reines, suchmaschinenoptimiertes HTML mit Open-Graph-Metadaten vorberechnet.
