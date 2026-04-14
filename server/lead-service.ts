import { sendCrmWebhook } from "@/server/integrations/crm";
import { sendLeadEmail } from "@/server/integrations/email";
import { sendTelegramNotification } from "@/server/integrations/telegram";
import { logger } from "@/server/logger";
import { findClientUserByEmail } from "@/server/repositories/client-user-repository";
import { createLead } from "@/server/repositories/lead-repository";

type CreateLeadPayload = {
  name: string;
  phone: string;
  email?: string;
  route: string;
  cargoType: string;
  weight?: string;
  volume?: string;
  comment?: string;
  source?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  consentGiven: boolean;
  clientUserId?: string;
  ip?: string;
  userAgent?: string;
};

export async function registerLead(payload: CreateLeadPayload) {
  const normalizedEmail = payload.email?.trim().toLowerCase();
  const clientFromEmail = !payload.clientUserId && normalizedEmail ? await findClientUserByEmail(normalizedEmail) : null;
  const clientUserId = payload.clientUserId ?? clientFromEmail?.id;

  const lead = await createLead({
    ...payload,
    email: normalizedEmail,
    clientUser: clientUserId ? { connect: { id: clientUserId } } : undefined,
    consentText: "Согласие на обработку персональных данных",
    consentAt: payload.consentGiven ? new Date() : null
  });

  const emailHtml = `
    <h2>Новая заявка с сайта Петрополь</h2>
    <p><strong>Имя:</strong> ${lead.name}</p>
    <p><strong>Телефон:</strong> ${lead.phone}</p>
    <p><strong>Email:</strong> ${lead.email ?? "-"}</p>
    <p><strong>Маршрут:</strong> ${lead.route}</p>
    <p><strong>Тип груза:</strong> ${lead.cargoType}</p>
    <p><strong>Вес:</strong> ${lead.weight ?? "-"}</p>
    <p><strong>Объем:</strong> ${lead.volume ?? "-"}</p>
    <p><strong>Комментарий:</strong> ${lead.comment ?? "-"}</p>
  `;

  const telegramText = [
    "Новая заявка Петрополь",
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Маршрут: ${lead.route}`,
    `Тип груза: ${lead.cargoType}`,
    `Источник: ${lead.source ?? "site"}`
  ].join("\n");

  const notifications = await Promise.allSettled([
    sendLeadEmail({ subject: `Новая заявка: ${lead.name}`, html: emailHtml }),
    sendTelegramNotification(telegramText),
    sendCrmWebhook({ type: "lead_created", lead })
  ]);

  notifications.forEach((result, index) => {
    if (result.status === "rejected") {
      logger.error("Lead notification failure", { channel: index, reason: String(result.reason) });
    }
  });

  return lead;
}
