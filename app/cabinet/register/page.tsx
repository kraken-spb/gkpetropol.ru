"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { clientRegisterSchema } from "@/features/client-auth/validation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type RegisterInput = {
  email: string;
  password: string;
  name?: string;
};

export default function ClientRegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<RegisterInput>({
    resolver: zodResolver(clientRegisterSchema)
  });

  const onSubmit = async (data: RegisterInput) => {
    setError("");
    const response = await fetch("/api/client/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({ message: "Ошибка регистрации" }));
      setError(payload.message ?? "Ошибка регистрации");
      return;
    }

    const nextPath = new URLSearchParams(window.location.search).get("next");
    const safeNextPath = nextPath && nextPath.startsWith("/cabinet") ? nextPath : "/cabinet";
    window.location.href = safeNextPath;
    router.refresh();
  };

  return (
    <section className="container flex min-h-[70vh] items-center justify-center py-16">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Регистрация клиента</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div>
              <Label htmlFor="name">Имя</Label>
              <Input id="name" type="text" placeholder="Иван Петров" {...register("name")} />
              {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name.message}</p> : null}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email.message}</p> : null}
            </div>
            <div>
              <Label htmlFor="password">Пароль</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password ? <p className="mt-1 text-sm text-red-600">{errors.password.message}</p> : null}
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Создание..." : "Создать аккаунт"}
            </Button>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <p className="text-sm text-slate-600">
              Уже есть аккаунт?{" "}
              <Link href="/cabinet/login" className="text-cyan-700 underline">
                Войти
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
