import * as z from "zod";

export const createBookSchema = z.object({
  title: z.string().min(1, "Title is required").max(50, "Title is too long"),
  ownerId: z.string().min(1, "Owner is required"),
  isAvailable: z.boolean(),
});

export type CreateBookFormValues = z.infer<typeof createBookSchema>;
