"use client";

import { useState, useTransition } from "react";
import type { LeadStatus } from "@prisma/client";

import { Select } from "@/components/ui/select";
import { leadStatusLabels } from "@/shared/constants";

const statuses: LeadStatus[] = ["NEW", "IN_PROGRESS", "CONTACTED", "WON", "LOST", "SPAM"];

type LeadStatusControlProps = {
  leadId: string;
  current: LeadStatus;
};

export function LeadStatusControl({ leadId, current }: LeadStatusControlProps) {
  const [status, setStatus] = useState<LeadStatus>(current);
  const [isPending, startTransition] = useTransition();

  return (
    <Select
      disabled={isPending}
      value={status}
      onChange={(event) => {
        const next = event.target.value as LeadStatus;
        setStatus(next);
        startTransition(async () => {
          await fetch(`/api/admin/leads/${leadId}/status`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ status: next })
          });
        });
      }}
    >
      {statuses.map((item) => (
        <option key={item} value={item}>
          {leadStatusLabels[item]}
        </option>
      ))}
    </Select>
  );
}
