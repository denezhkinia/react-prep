import { z } from "zod";

/** Ответ GET /products/categories: { slug: "smartphones", name: "Smartphones", url: "..." } */
export const categorySchema = z.object({
  slug: z.string(),
  name: z.string(),
  url: z.string(),
});

export const categoryListSchema = z.array(categorySchema);

export type Category = z.infer<typeof categorySchema>;
