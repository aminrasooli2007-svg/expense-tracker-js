
import { z } from "zod";

const passwordSchema = z
  .string()
  .min(9, "Password must be at least 9 characters")
  .refine(
    (password) => Buffer.byteLength(password, "utf8") <= 72,
    "Password must not exceed 72 bytes"
  );

export const registerSchema = z.object({
  firstName: z.string().trim().min(2).max(50),
  lastName: z.string().trim().min(2).max(50),
  email: z.string().trim().email().max(255),
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: passwordSchema,
});
