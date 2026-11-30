import { fetchProducts } from "@/src/features/products/api/productsApi";
import { ProductCard } from "@/src/features/products/components/ProductCard";
import { CategoryFilter } from "./CategoryFilter";
import { Container, Box, Typography, Grid } from "@mui/material";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fundstücke & Spezialitäten | pixel & bohne",
  description: "Entdecke Kaffee, Schreibtisch-Upgrades und Kurioses für Entwickler.",
};

// TODO (Übung 3): PageProps mit searchParams: Promise<{ category?: string }> typisieren
interface PageProps {
  searchParams?: Promise<{ category?: string }>;
}

export default function ProductsPage({ searchParams }: PageProps) {
  // TODO (Übung 2): Asynchroner Server Component Datenabruf:
  // const products = await fetchProducts("Alle");
  //
  // TODO (Übung 3): Kategorie aus searchParams dynamisch an fetchProducts übergeben:
  // const { category } = (await searchParams) || {};
  // const products = await fetchProducts(category as any || "Alle");


  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="text.secondary">
          SERVER COMPONENT · DIRECT DATA FETCHING · STREAMING
        </Typography>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Fundstücke im Shop
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Diese Seite wird auf dem Server vorbereitet. Keine clientseitigen <code>useEffect</code>-Ladebalken nötig.
        </Typography>

        {/* TODO (Übung 3): Client Boundary - CategoryFilter einbinden */}
      </Box>

      <Grid container spacing={3}>
      {/* TODO (Übung 2): products mappen und mit ProductCard im MUI Grid rendern */}
      </Grid>
    </Container>
  );
}
