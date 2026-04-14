"use client";

import type { LeadInput } from "@/features/leads/validation";

export async function submitLead(payload: LeadInput) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({ message: "Ошибка отправки" }));
    throw new Error(body.message ?? "Ошибка отправки");
  }

  return response.json();
}

export function maskPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  const normalized = digits.startsWith("8") ? `7${digits.slice(1)}` : digits;
  const d = normalized.startsWith("7") ? normalized.slice(1) : normalized;

  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);

  if (!parts.length) return "+7";

  let result = "+7";
  if (parts[0]) result += ` (${parts[0]}`;
  if (parts[0]?.length === 3) result += ")";
  if (parts[1]) result += ` ${parts[1]}`;
  if (parts[2]) result += `-${parts[2]}`;
  if (parts[3]) result += `-${parts[3]}`;

  return result;
}
