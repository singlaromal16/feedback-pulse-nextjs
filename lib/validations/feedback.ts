
import { z } from "zod";

export const createFeedbackSchema = z.object({
  customer_name: z.string()
    .trim()
    .min(2)
    .max(100),

  message: z.string()
    .trim()
    .min(5)
    .max(3000),

  rating: z.number()
    .int()
    .min(1)
    .max(5),

  source: z.enum([
    "review",
    "survey",
    "support",
  ]).default("review"),
});

export const updateFeedbackSchema =
  createFeedbackSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required",
    }
  );
