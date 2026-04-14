import { z } from "zod";

export const clientLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const clientRegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().trim().min(2).max(120).optional().or(z.literal(""))
});
