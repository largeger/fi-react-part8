"use server";

import { revalidatePath } from "next/cache";
import { saveReview } from "@/src/features/products/api/productsApi";

export async function addReviewAction(formData: FormData): Promise<void> {
  const productId = Number(formData.get("productId"));
  const author = (formData.get("author") as string)?.trim() || "Anonymer Coder";
  const rating = Number(formData.get("rating")) || 5;
  const comment = (formData.get("comment") as string)?.trim();

  if (!productId || !comment) {
    return;
  }

  await saveReview({
    id: `rev-${Date.now()}`,
    productId,
    author,
    rating,
    comment,
    date: new Date().toLocaleDateString("de-DE"),
  });

  // Next.js Cache für die dynamische Produktseite invalidieren
  revalidatePath(`/products/${productId}`);
}
