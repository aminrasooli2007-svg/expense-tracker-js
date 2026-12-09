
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
    "Amount must be greater than zero"
  );

const debtFields = {
  person: z.string().trim().min(1).max(100),
  description: z.string().trim().max(250).nullable().optional(),
  type: z.enum(["owed", "owe"]),
  amount: amountSchema,
  dueDate: z.union([z.null(), z.coerce.date()]).optional(),
};

export const createDebtSchema = z.object(debtFields);

export const updateDebtSchema = z
  .object(debtFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

export const createDebtPaymentSchema = z.object({
  amount: amountSchema,
  date: z.coerce.date().optional(),
  note: z.string().trim().max(250).nullable().optional(),
});

export const debtIdSchema = z.object({
  id: z.string().uuid(),
});
