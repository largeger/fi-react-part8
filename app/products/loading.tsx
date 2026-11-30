import { Container, Box, Grid, Skeleton } from "@mui/material";

export default function LoadingProducts() {
  // TODO (Übung 2): Next.js Streaming Skeleton UI
  // Erstelle MUI Skeleton-Platzhalter für Header und 6 Produktkarten während des Ladens
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Skeleton variant="text" width={240} height={24} sx={{ mb: 1 }} />
        <Skeleton variant="text" width={320} height={40} sx={{ mb: 1 }} />
      </Box>

      <Grid container spacing={3}>
        {[1, 2, 3].map((i) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
            <Skeleton variant="rectangular" height={260} sx={{ borderRadius: 3 }} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
