import { fetchProductById, fetchProducts } from "@/src/features/products/api/productsApi";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Container,
  Box,
  Typography,
  Chip,
  Paper,
  Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { AddToCartButton } from "./AddToCartButton";
import { ReviewSection } from "./ReviewSection";

interface Props {
  params: Promise<{ id: string }>;
}

// TODO (Übung 5): 1. Static Site Generation (SSG): Vorberechnung aller 5 Produkt-URLs zur Build-Zeit
export async function generateStaticParams() {
  // const products = await fetchProducts("Alle");
  // return products.map((p) => ({ id: String(p.id) }));
  return [];
}

// TODO (Übung 5): 2. Dynamische SEO & Open-Graph Metadaten
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProductById(Number(id));

  if (!product) {
    return { title: "Produkt nicht gefunden | pixel & bohne" };
  }

  // TODO: Titel & Open-Graph Metadaten definieren
  return {
    title: `${product.emoji} ${product.name} | pixel & bohne`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await fetchProductById(Number(id));

  // TODO (Übung 5): 4. Ungültige IDs mit notFound() abfangen
  if (!product) {
    notFound();
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Link href="/products" style={{ textDecoration: "none" }}>
        <Button
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 3 }}
        >
          Zurück zur Übersicht
        </Button>
      </Link>

      <Paper elevation={2} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 3 }}>
        <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", sm: "row" } }}>
          <Box
            sx={{
              fontSize: "6rem",
              lineHeight: 1,
              bgcolor: "background.default",
              p: 3,
              borderRadius: 3,
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {product.emoji}
          </Box>

          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
              <Chip label={product.category} color="secondary" size="small" />
            </Box>

            <Typography variant="h4" fontWeight={800} gutterBottom>
              {product.name}
            </Typography>

            <Typography variant="h4" fontWeight={700} color="primary" sx={{ my: 2 }}>
              {product.price.toFixed(2)} €
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
              {product.description}
            </Typography>

            <Box sx={{ mt: 3 }}>
              <AddToCartButton product={product} />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Review Section (Übung 6) */}
      <ReviewSection productId={product.id} reviews={product.reviews || []} />
    </Container>
  );
}
