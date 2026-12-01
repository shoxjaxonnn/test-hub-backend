import { z } from "zod";

export const regionSchema = z.object({
  oblast: z.string().min(1),
  raion: z.string().optional(),
  village: z.string().optional(),
});
