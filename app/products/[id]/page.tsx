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

// 1. Static Site Generation (SSG): Vorberechnung aller 5 Produkt-URLs zur Build-Zeit
export async function generateStaticParams() {
  const products = await fetchProducts("Alle");
  return products.map((p) => ({ id: String(p.id) }));
}

// 2. Dynamische SEO & Open-Graph Metadaten
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProductById(Number(id));

  if (!product) {
    return {
      title: "Produkt nicht gefunden | pixel & bohne",
    };
  }

  return {
    title: `${product.emoji} ${product.name} | pixel & bohne`,
    description: product.description,
    openGraph: {
      title: `${product.name} | pixel & bohne`,
      description: product.description,
      type: "website",
    },
  };
}

// 3. Server Component Detailseite
export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await fetchProductById(Number(id));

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
              borderRadius: 3,
              p: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: { sm: 180 },
            }}
          >
            {product.emoji}
          </Box>

          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ mb: 1 }}>
              <Chip label={product.category} color="secondary" size="small" />
            </Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>
              {product.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.7 }}>
              {product.description}
            </Typography>

            <Box
              sx={{
                mt: 4,
                pt: 3,
                borderTop: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  PREIS (INKL. MWST.)
                </Typography>
                <Typography variant="h4" fontWeight={800} color="primary">
                  {product.price.toFixed(2)} €
                </Typography>
              </Box>

              <AddToCartButton product={product} />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Bewertungen mit Server Action */}
      <ReviewSection productId={product.id} reviews={product.reviews || []} />
    </Container>
  );
}
