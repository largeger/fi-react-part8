import type { Metadata } from "next";
import { Container, Typography, Paper } from "@mui/material";

// TODO (Übung 1): Statisches Metadata-Objekt mit title ("Über uns | pixel & bohne") und passender description exportieren
export const metadata: Metadata = {
  title: "Über uns | pixel & bohne",
  description: "Die Philosophie hinter pixel & bohne: Handwerk, Kaffee und Liebe zu klarem Code.",
};

export default function AboutPage() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* TODO (Übung 1):
          1. Überschrift & Leitmotiv darstellen
          2. Die drei Säulen (Hardware & Desk, Frische Röstungen, Next.js Power) mit MUI Typography & Paper implementieren
      */}
      <Typography variant="overline" color="secondary" fontWeight={700}>
        TRADITION TRIFFT CODE
      </Typography>
      <Typography variant="h3" fontWeight={800} gutterBottom>
        Über pixel & bohne
      </Typography>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          my: 4,
          borderLeft: "4px solid",
          borderColor: "secondary.main",
          bgcolor: "background.paper",
          borderRadius: 2,
        }}
      >
        <Typography variant="h6" fontStyle="italic" color="text.primary">
          „Guter Code braucht klaren Kopf. Und exzellenten Kaffee.“
        </Typography>
      </Paper>
    </Container>
  );
}
