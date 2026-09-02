import { z } from "zod";

function isImageReference(value: string) {
  if (!value) {
    return true;
  }

  if (value.startsWith("/")) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export const adminLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const leadStatusSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "CONTACTED", "WON", "LOST", "SPAM"])
});

export const serviceUpsertSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  shortDescription: z.string().min(2),
  fullDescription: z.string().min(5),
  isPublished: z.boolean(),
  seoTitle: z.string().optional().or(z.literal("")),
  seoDescription: z.string().optional().or(z.literal(""))
});

export const pageUpsertSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  content: z.string().min(5),
  isPublished: z.boolean(),
  seoTitle: z.string().optional().or(z.literal("")),
  seoDescription: z.string().optional().or(z.literal(""))
});

export const caseUpsertSchema = z.object({
  id: z.string().min(1).optional(),
  slug: z.string().min(2),
  title: z.string().min(2),
  description: z.string().min(5),
  route: z.string().min(2),
  cargoType: z.string().min(2),
  result: z.string().min(2),
  image: z
    .string()
    .trim()
    .refine(isImageReference, "Image must be an absolute URL or a local path")
    .optional(),
  isPublished: z.boolean()
});

export const faqUpsertSchema = z.object({
  id: z.string().min(1).optional(),
  question: z.string().min(5),
  answer: z.string().min(5),
  sortOrder: z.number().int().min(0),
  isPublished: z.boolean()
});

export const reviewUpsertSchema = z.object({
  id: z.string().min(1).optional(),
  authorName: z.string().min(2),
  companyName: z.string().optional().or(z.literal("")),
  text: z.string().min(5),
  rating: z.number().int().min(1).max(5),
  isPublished: z.boolean()
});

export const adminUserUpsertSchema = z
  .object({
    id: z.string().min(1).optional(),
    email: z.string().email(),
    role: z.enum(["OWNER", "EDITOR", "VIEWER"]),
    password: z.string().optional().or(z.literal(""))
  })
  .superRefine((data, ctx) => {
    if (!data.id && (!data.password || data.password.length < 8)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Password must contain at least 8 characters",
        path: ["password"]
      });
    }
  });

export const siteSettingsUpsertSchema = z.object({
  entries: z.array(
    z.object({
      key: z.string().min(1),
      value: z.string()
    })
  )
});
