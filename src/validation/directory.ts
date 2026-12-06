// The Euro Map — src/validation/directory.ts (replacement)
// Extends the Minted Directory schema with the fields a business
// directory needs. All new fields are optional so existing demo
// listings still validate. Zod strips nothing here — fields are
// declared, so they survive validation and reach the page.
import { z } from "zod";

export const directorySchema = (imageSchema: z.ZodTypeAny) =>
  z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
    icon: z.string().optional(),
    image: imageSchema.optional(),
    link: z.string().url().optional(),
    featured: z.boolean().default(false),
    // --- The Euro Map fields ---
    // Nullable: the merged directory.json uses null (not omission)
    // for missing review_count / address / phone / price_level /
    // open_status, so these must accept null as well as omission.
    rating: z.number().min(0).max(5).nullable().optional(),
    review_count: z.number().int().min(0).nullable().optional(),
    address: z.string().nullable().optional(),
    phone: z.string().nullable().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    country_code: z.string().optional(),
    category: z.string().optional(),
    price_level: z.string().nullable().optional(),
    open_status: z.string().nullable().optional(),
    source: z.string().optional(),
  });
