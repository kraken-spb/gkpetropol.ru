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

export function CallbackForm() {
  const [message, setMessage] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      route: "Уточняется",
      cargoType: "Уточняется",
      source: "callback-widget",
      consentGiven: false,
      honeypot: ""
    }
  });

  const onSubmit = async (values: LeadInput) => {
    try {
      await submitLead(values);
      setMessage("Спасибо, мы перезвоним в ближайшее время.");
      reset({
        name: "",
        phone: "+7",
        route: "Уточняется",
        cargoType: "Уточняется",
        source: "callback-widget",
        consentGiven: false,
        honeypot: ""
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ошибка отправки");
    }
  };

  return (
    <form className="grid gap-3 rounded-xl border bg-white p-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3 className="text-lg font-semibold">Заказать звонок</h3>
      <div>
        <Label htmlFor="callback-name">Имя</Label>
        <Input id="callback-name" placeholder="Ваше имя" {...register("name")} />
        {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name.message}</p> : null}
      </div>
      <div>
        <Label htmlFor="callback-phone">Телефон</Label>
        <Input
          id="callback-phone"
          placeholder="+7 (900) 000-00-00"
          {...register("phone")}
          onChange={(event) => {
            setValue("phone", maskPhone(event.target.value), { shouldValidate: true });
          }}
        />
        {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p> : null}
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
        {isSubmitting ? "Отправка..." : "Перезвоните мне"}
      </Button>
      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
    </form>
  );
}
