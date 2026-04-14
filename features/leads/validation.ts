import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Укажите имя"),
  phone: z
    .string()
    .min(10, "Укажите телефон")
    .regex(/^[+()\d\s-]+$/, "Телефон содержит недопустимые символы"),
  email: z.string().email("Некорректный email").optional().or(z.literal("")),
  route: z.string().min(3, "Укажите маршрут"),
  cargoType: z.string().min(2, "Укажите тип груза"),
  weight: z.string().optional(),
  volume: z.string().optional(),
  comment: z.string().max(1_000).optional(),
  source: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmTerm: z.string().optional(),
  utmContent: z.string().optional(),
  consentGiven: z.boolean().refine((value) => value, {
    message: "Необходимо согласие на обработку данных"
  }),
  honeypot: z.string().max(0).optional()
});

export type LeadInput = z.infer<typeof leadSchema>;
