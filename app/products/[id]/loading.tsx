import { Container, Box, Paper, Skeleton } from "@mui/material";

export default function LoadingProductDetail() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Zurück-Button Skeleton */}
      <Skeleton variant="rounded" width={160} height={36} sx={{ mb: 3 }} />

      {/* Produkt-Detail Card Skeleton */}
      <Paper elevation={2} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 3 }}>
        <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", sm: "row" } }}>
          {/* Emoji/Bild Platzhalter */}
          <Skeleton
            variant="rounded"
            sx={{
              width: { xs: "100%", sm: 180 },
              height: 180,
              borderRadius: 3,
              flexShrink: 0,
            }}
          />

          {/* Produktdetails */}
          <Box sx={{ flexGrow: 1 }}>
            {/* Category Chip */}
            <Skeleton variant="rounded" width={80} height={24} sx={{ mb: 1.5, borderRadius: 4 }} />

            {/* Titel */}
            <Skeleton variant="text" width="70%" height={48} sx={{ mb: 1 }} />

            {/* Beschreibung */}
            <Skeleton variant="text" width="100%" height={24} />
            <Skeleton variant="text" width="90%" height={24} />
            <Skeleton variant="text" width="60%" height={24} sx={{ mb: 3 }} />

            {/* Preis & Button Bar */}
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
                <Skeleton variant="text" width={100} height={16} />
                <Skeleton variant="text" width={120} height={40} />
              </Box>
              <Skeleton variant="rounded" width={180} height={42} sx={{ borderRadius: 2 }} />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Review Section Skeleton */}
      <Box sx={{ mt: 6 }}>
        <Skeleton variant="text" width={220} height={36} sx={{ mb: 2 }} />
        <Paper elevation={1} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
          <Skeleton variant="text" width={180} height={28} sx={{ mb: 1 }} />
          <Skeleton variant="text" width="100%" height={20} sx={{ mb: 2 }} />
          <Skeleton variant="rounded" width="100%" height={100} sx={{ borderRadius: 2 }} />
        </Paper>
      </Box>
    </Container>
  );
}
