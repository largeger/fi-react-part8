"use server";

import { revalidatePath } from "next/cache";
import { saveReview } from "@/src/features/products/api/productsApi";

export async function addReviewAction(formData: FormData): Promise<void> {
  // TODO (Übung 6): Server Action mit Cache Revalidation
  // 1. Werte aus dem FormData-Objekt extrahieren:
  //    const productId = Number(formData.get("productId"));
  //    const author = (formData.get("author") as string)?.trim() || "Anonymer Coder";
  //    const rating = Number(formData.get("rating")) || 5;
  //    const comment = (formData.get("comment") as string)?.trim();
  //
  // 2. Validieren und Review speichern mit saveReview({...}):
  //    await saveReview({ id: `rev-${Date.now()}`, productId, author, rating, comment, date: new Date().toLocaleDateString("de-DE") });
  //
  // 3. Cache für die dynamische Produktseite invalidieren:
  //    revalidatePath(`/products/${productId}`);
}
