import type { Metadata } from "next";
import { Container, Box, Typography, Paper, Grid } from "@mui/material";

export const metadata: Metadata = {
  title: "Über uns | pixel & bohne",
  description: "Die Philosophie hinter pixel & bohne: Handwerk, Kaffee und Liebe zu klarem Code.",
};

export default function AboutPage() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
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

      <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
        pixel &amp; bohne entstand am Schreibtisch: Aus der Suche nach verlässlichem Zubehör, 
        gutem Röstkaffee und humorvollen Kuriositäten für den Entwickleralltag.
      </Typography>
      <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
        In Modul 06 haben wir die Feature-Architektur und das MUI-Design-System gebaut. In Modul 07 
        folgten Vitest- und RTL-Tests. Jetzt in <strong>Modul 08</strong> vollziehen wir den nächsten
        evolutionären Schritt: Die Migration auf den <strong>Next.js App Router</strong> mit React Server Components,
        Static Site Generation (SSG) und Server Actions.
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={1} sx={{ p: 3, height: "100%", borderRadius: 3 }}>
            <Typography variant="h4" mb={1}>⌨️</Typography>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Hardware & Desk
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Ergonomisches Equipment für lange Arbeitstage.
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={1} sx={{ p: 3, height: "100%", borderRadius: 3 }}>
            <Typography variant="h4" mb={1}>☕</Typography>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Frische Röstungen
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Schonend geröstete Bohnen für magenfreundlichen Genuss.
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={1} sx={{ p: 3, height: "100%", borderRadius: 3 }}>
            <Typography variant="h4" mb={1}>🚀</Typography>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Next.js Power
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Blitzschnelle Ladezeiten durch SSR, SSG und RSC.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
