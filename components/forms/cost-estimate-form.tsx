"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { submitLead, maskPhone } from "@/features/leads/client";
import { leadSchema, type LeadInput } from "@/features/leads/validation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CostEstimateForm() {
  const [message, setMessage] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      source: "cost-estimate",
      consentGiven: false,
      honeypot: ""
    }
  });

  const onSubmit = async (values: LeadInput) => {
    try {
      await submitLead(values);
      setMessage("Расчет отправим на email или в мессенджер в течение 30 минут.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ошибка отправки");
    }
  };

  return (
    <form className="grid gap-3 rounded-xl border bg-slate-50 p-6" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3 className="text-xl font-semibold">Получить расчет стоимости</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <Label htmlFor="estimate-route">Маршрут</Label>
          <Input id="estimate-route" {...register("route")} placeholder="Санкт-Петербург -> Краснодар" />
          {errors.route ? <p className="text-sm text-red-600">{errors.route.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="estimate-cargo">Тип груза</Label>
          <Input id="estimate-cargo" {...register("cargoType")} placeholder="Продукты питания" />
          {errors.cargoType ? <p className="text-sm text-red-600">{errors.cargoType.message}</p> : null}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <Label htmlFor="estimate-name">Имя</Label>
          <Input id="estimate-name" {...register("name")} placeholder="Ваше имя" />
        </div>
        <div>
          <Label htmlFor="estimate-phone">Телефон</Label>
          <Input
            id="estimate-phone"
            {...register("phone")}
            onChange={(event) => {
              setValue("phone", maskPhone(event.target.value), { shouldValidate: true });
            }}
            placeholder="+7 (900) 000-00-00"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="estimate-email">Email</Label>
        <Input id="estimate-email" type="email" {...register("email")} placeholder="client@company.ru" />
      </div>
      <input type="text" className="hidden" autoComplete="off" tabIndex={-1} {...register("honeypot")} />
      <label className="flex items-start gap-2 text-xs text-slate-600">
        <Checkbox {...register("consentGiven")} />
        <span>
          Согласен с
          <Link href="/privacy-policy" className="mx-1 text-cyan-700 underline">
            политикой
          </Link>
          и
          <Link href="/personal-data-consent" className="ml-1 text-cyan-700 underline">
            согласием
          </Link>
          .
        </span>
      </label>
      {errors.consentGiven ? <p className="text-sm text-red-600">{errors.consentGiven.message}</p> : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Отправка..." : "Получить расчет"}
      </Button>
      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
    </form>
  );
}
