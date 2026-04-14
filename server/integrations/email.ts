import nodemailer from "nodemailer";

import { logger } from "@/server/logger";

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user,
      pass
    }
  });
}

export async function sendLeadEmail(payload: {
  subject: string;
  html: string;
}) {
  const transport = getTransport();
  if (!transport) {
    logger.info("SMTP is not configured, skipping email notification");
    return;
  }

  const to = process.env.LEAD_NOTIFY_EMAIL;
  const from = process.env.SMTP_FROM;

  if (!to || !from) {
    logger.warn("SMTP recipients are not configured");
    return;
  }

  await transport.sendMail({
    from,
    to,
    subject: payload.subject,
    html: payload.html
  });
}
