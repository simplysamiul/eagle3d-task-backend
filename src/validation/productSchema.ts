import { z } from "zod";

export const productCreateSchema = z.object({
  name: z.string().min(1, "Name is required"),
  productImg: z.string().optional(),
  price: z.number().nonnegative(),
  quantity: z.number().int().nonnegative(),
  status: z.enum(["active", "inactive", "archived"]).optional(),
  description: z.string().optional()
});

export const productUpdateSchema = productCreateSchema.partial().extend({
  id: z.string()
});
