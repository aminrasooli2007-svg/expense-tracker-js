
import { z } from "zod";

const amountSchema = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine(
    (value) => /^(?:0|[1-9]\d{0,9})(?:\.\d{1,2})?$/.test(value),
    "Amount must have at most 10 integer digits and 2 decimal places"
  )
  .refine((value) => Number(value) > 0, "Amount must be greater than zero");

const transactionFields = {
  title: z.string().trim().min(1).max(100),
  amount: amountSchema,
  type: z.string().trim().min(1).max(30),
  category: z.string().trim().min(1).max(50),
  date: z.coerce.date(),
};

export const createTransactionSchema = z.object(transactionFields);

export const updateTransactionSchema = z
  .object(transactionFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

export const transactionIdSchema = z.object({
  id: z.string().uuid(),
});
