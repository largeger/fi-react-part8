"use server";

import { revalidatePath } from "next/cache";
import { saveReview } from "@/src/features/products/api/productsApi";

export async function addReviewAction(formData: FormData): Promise<void> {
  // TODO (Übung 6): Server Action mit Cache Revalidation
  // 1. Werte aus dem FormData-Objekt extrahieren:
  //
  // 2. Validieren und Review speichern mit saveReview({...}):
  //
  // 3. Cache für die dynamische Produktseite invalidieren:
}
