import Link from "next/link";
import { fetchProducts } from "@/src/features/products/api/productsApi";
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import { ProductCard } from "@/src/features/products/components/ProductCard";

export default async function HomePage() {
  const allProducts = await fetchProducts("Alle");
  const featured = allProducts.slice(0, 3);

  return (
    <Box>
      {/* Hero-Banner im originalen Pixel & Bohne Slate-Stil */}
      <Box
        sx={{
          py: 8,
          px: 3,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Typography variant="overline" color="secondary" fontWeight={700}>
            NEXT.JS APP ROUTER · SERVER COMPONENTS · DIE EVOLUTION VON TEIL 06 & 07
          </Typography>
          <Typography variant="h2" fontWeight={800} gutterBottom sx={{ letterSpacing: "-1px" }}>
            pixel <em>&amp;</em> bohne.
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9, maxWidth: 800, mb: 4, fontWeight: 400 }}>
            Der nächste evolutionäre Schritt nach der SPA: Serverseitiges Rendering (SSR), 
            statische Seitengenerierung (SSG) und React Server Components für beste SEO und minimale Ladezeiten.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Link href="/products" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                sx={{ fontWeight: 700 }}
              >
                Zum Sortiment →
              </Button>
            </Link>
            <Link href="/about" style={{ textDecoration: "none" }}>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
              >
                Über das Projekt
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      {/* Featured Products */}
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 4 }}>
          <Box>
            <Typography variant="overline" color="text.secondary">
              HIGHLIGHTS
            </Typography>
            <Typography variant="h4" fontWeight={800}>
              Ausgewählte Fundstücke
            </Typography>
          </Box>
          <Link href="/products" style={{ textDecoration: "none" }}>
            <Button variant="text" color="primary">
              Alle Produkte ansehen →
            </Button>
          </Link>
        </Box>

        <Grid container spacing={3}>
          {featured.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
