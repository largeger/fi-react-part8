import { Box, Typography, Paper, TextField, Button, MenuItem, Rating, Divider } from "@mui/material";
import { addReviewAction } from "@/app/actions/productActions";
import type { Review } from "@/src/shared/types/product";

interface Props {
  productId: number;
  reviews: Review[];
}

export function ReviewSection({ productId, reviews }: Props) {
  return (
    <Box sx={{ mt: 6 }}>
      <Typography variant="h5" fontWeight={800} gutterBottom>
        Kundenbewertungen ({reviews.length})
      </Typography>

      <Paper elevation={1} sx={{ p: 3, mb: 4, borderRadius: 3, bgcolor: "background.paper" }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Eigene Bewertung abgeben
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Wird via Next.js Server Action serverseitig gespeichert und per <code>revalidatePath</code> sofort sichtbar gemacht.
        </Typography>

        <Box component="form" action={addReviewAction} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <input type="hidden" name="productId" value={productId} />

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              name="author"
              label="Dein Name"
              size="small"
              required
              placeholder="z. B. Lisa"
              sx={{ flexGrow: 1, minWidth: 200 }}
            />
            <TextField
              name="rating"
              label="Bewertung"
              select
              defaultValue={5}
              size="small"
              sx={{ minWidth: 160 }}
            >
              <MenuItem value={5}>⭐⭐⭐⭐⭐ (5/5)</MenuItem>
              <MenuItem value={4}>⭐⭐⭐⭐ (4/5)</MenuItem>
              <MenuItem value={3}>⭐⭐⭐ (3/5)</MenuItem>
              <MenuItem value={2}>⭐⭐ (2/5)</MenuItem>
              <MenuItem value={1}>⭐ (1/5)</MenuItem>
            </TextField>
          </Box>

          <TextField
            name="comment"
            label="Dein Erfahrungsbericht / Feedback"
            multiline
            rows={3}
            required
            placeholder="Wie unterstützt dich das Produkt beim Coden? Qualität, Haptik, Geschmack..."
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained" color="primary">
              Bewertung absenden (Server Action)
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Bewertungen anzeigen */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {reviews.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
            Noch keine Bewertungen vorhanden. Sei der Erste!
          </Typography>
        ) : (
          reviews.map((r) => (
            <Paper key={r.id} elevation={0} sx={{ p: 2, border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
                <Typography variant="subtitle2" fontWeight={700}>
                  {r.author}
                </Typography>
                <Rating value={r.rating} readOnly size="small" />
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {r.comment}
              </Typography>
              <Typography variant="caption" color="text.disabled" sx={{ display: "block", mt: 1 }}>
                {r.date}
              </Typography>
            </Paper>
          ))
        )}
      </Box>
    </Box>
  );
}
