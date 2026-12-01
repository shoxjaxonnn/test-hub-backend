import { z } from "zod";

export const regionSchema = z.object({
  oblast: z.string().min(1),
  raion: z.string().optional(),
  village: z.string().optional(),
});
export const createUserSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  password: z.string().min(8),
  displayName: z.string().min(1).max(100),
  region: regionSchema.optional(),
});