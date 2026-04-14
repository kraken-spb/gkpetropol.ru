"use client";

import { useMemo, useState } from "react";
import type { AdminRole } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

type AdminUserListItem = {
  id: string;
  email: string;
  role: AdminRole;
  createdAt: string | Date;
};

type AdminUserEditorProps = {
  items: AdminUserListItem[];
};

type AdminUserFormState = {
  id?: string;
  email: string;
  role: AdminRole;
  password: string;
};

const initialForm: AdminUserFormState = {
  email: "",
  role: "EDITOR",
  password: ""
};

function mapUserToForm(item: AdminUserListItem): AdminUserFormState {
  return {
    id: item.id,
    email: item.email,
    role: item.role,
    password: ""
  };
}

export function AdminUserEditor({ items }: AdminUserEditorProps) {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<AdminUserFormState>(initialForm);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedUser = useMemo(() => items.find((item) => item.id === selectedId) ?? null, [items, selectedId]);

  const onSelectUser = (item: AdminUserListItem) => {
    setSelectedId(item.id);
    setForm(mapUserToForm(item));
    setMessage("");
  };

  const onCreateNew = () => {
    setSelectedId(null);
    setForm(initialForm);
    setMessage("");
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({ message: "Save error" }));
      setMessage(payload.message ?? "Save error");
      return;
    }

    setMessage("Saved. Refresh the page to see updated list.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form className="grid gap-3 rounded-lg border bg-white p-4" onSubmit={onSubmit}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">{selectedUser ? "Edit admin user" : "New admin user"}</h3>
          {selectedUser ? (
            <Button type="button" variant="outline" onClick={onCreateNew}>
              Create new
            </Button>
          ) : null}
        </div>
        <div>
          <Label htmlFor="admin-user-email">Email</Label>
          <Input
            id="admin-user-email"
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="admin-user-role">Role</Label>
          <Select
            id="admin-user-role"
            value={form.role}
            onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value as AdminRole }))}
          >
            <option value="OWNER">OWNER</option>
            <option value="EDITOR">EDITOR</option>
            <option value="VIEWER">VIEWER</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="admin-user-password">{selectedUser ? "New password (optional)" : "Password"}</Label>
          <Input
            id="admin-user-password"
            type="password"
            placeholder={selectedUser ? "Leave empty to keep current password" : "At least 8 chars"}
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          />
        </div>
        <Button type="submit">Save</Button>
        {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      </form>

      <div className="rounded-lg border bg-white p-4">
        <h3 className="text-lg font-semibold">Admin users</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {items.map((item) => (
            <li key={item.id} className="rounded border px-3 py-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{item.email}</p>
                  <p className="text-xs text-slate-500">Role: {item.role}</p>
                  <p className="text-xs text-slate-500">
                    Created: {new Date(item.createdAt).toLocaleString("ru-RU")}
                  </p>
                </div>
                <Button type="button" variant="outline" onClick={() => onSelectUser(item)}>
                  Edit
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
