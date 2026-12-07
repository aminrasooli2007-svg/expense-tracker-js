
import { z } from "zod";

const amountSchema = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine(
    (value) => /^(?:0|[1-9]\d{0,9})(?:\.\d{1,2})?$/.test(value),
    "Amount must have at most 10 integer digits and 2 decimal places"
  )
  .refine(
    (value) => Number(value) > 0,
    "Budget amount must be greater than zero"
  );

export const createBudgetSchema = z.object({
  category: z.string().trim().min(1).max(50),
  amount: amountSchema,
  month: z.string().regex(
    /^\d{4}-\d{2}$/,
    "Month must use YYYY-MM format"
  ),
});

export const updateBudgetSchema = z
  .object({
    category: z.string().trim().min(1).max(50).optional(),
    amount: amountSchema.optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

export const budgetIdSchema = z.object({
  id: z.string().uuid(),
});
