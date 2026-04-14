import { logger } from "@/server/logger";

export async function sendCrmWebhook(payload: Record<string, unknown>) {
  const webhook = process.env.CRM_WEBHOOK_URL;

  if (!webhook) {
    logger.info("CRM webhook url is empty, skipping webhook");
    return;
  }

  const response = await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`CRM webhook failed with status ${response.status}`);
  }
}
