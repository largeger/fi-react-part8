"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ToggleButtonGroup, ToggleButton, Box, Typography } from "@mui/material";
import type { CategoryFilter as CategoryFilterType } from "@/src/shared/types/product";

const categories: CategoryFilterType[] = ["Alle", "Kaffee", "Schreibtisch", "Kurioses"];

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = (searchParams.get("category") as CategoryFilterType) || "Alle";

  const handleChange = (_event: React.MouseEvent<HTMLElement>, newCategory: CategoryFilterType | null) => {
    // TODO (Übung 3): URL via router.push aktualisieren
    // Wenn newCategory == "Alle" -> params.delete("category"), sonst params.set("category", newCategory)
    // router.push(query ? `/products?${query}` : "/products");
  };

  return (
    <Box sx={{ mb: 3 }}>
      {/* TODO (Übung 3): ToggleButtonGroup mit Buttons für Alle, Kaffee, Schreibtisch, Kurioses rendern */}
      <ToggleButtonGroup
        value={currentCategory}
        exclusive
        onChange={handleChange}
        size="small"
        sx={{ flexWrap: "wrap", gap: 1 }}
      >
        {categories.map((c) => (
          <ToggleButton
            key={c}
            value={c}
            sx={{
              borderRadius: "20px !important",
              px: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {c}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
