"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { submitLead, maskPhone } from "@/features/leads/client";
import { leadSchema, type LeadInput } from "@/features/leads/validation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type LeadFormProps = {
  source?: string;
  title?: string;
};

type UTMState = {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
};

const emptyUtm: UTMState = {
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  utmTerm: "",
  utmContent: ""
};

export function LeadForm({ source = "website", title = "Оставить заявку на перевозку" }: LeadFormProps) {
  const [serverMessage, setServerMessage] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [utm, setUtm] = useState<UTMState>(emptyUtm);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextUtm = {
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
      utmTerm: params.get("utm_term") ?? "",
      utmContent: params.get("utm_content") ?? ""
    };
    setUtm(nextUtm);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      source,
      consentGiven: false,
      honeypot: "",
      ...emptyUtm
    }
  });

  useEffect(() => {
    setValue("utmSource", utm.utmSource);
    setValue("utmMedium", utm.utmMedium);
    setValue("utmCampaign", utm.utmCampaign);
    setValue("utmTerm", utm.utmTerm);
    setValue("utmContent", utm.utmContent);
  }, [utm, setValue]);

  const onSubmit = async (values: LeadInput) => {
    setServerMessage("");
    setIsSuccess(false);

    try {
      await submitLead({ ...values, ...utm, source });
      setIsSuccess(true);
      setServerMessage("Спасибо. Мы свяжемся с вами в ближайшее время.");
      reset({
        name: "",
        phone: "+7",
        email: "",
        route: "",
        cargoType: "",
        weight: "",
        volume: "",
        comment: "",
        source,
        consentGiven: false,
        honeypot: "",
        ...utm
      });
    } catch (error) {
      setServerMessage(error instanceof Error ? error.message : "Не удалось отправить форму");
    }
  };

  return (
    <Card id="lead-form" className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-2 md:grid-cols-2">
            <div>
              <Label htmlFor="name">Имя</Label>
              <Input id="name" placeholder="Иван" {...register("name")} />
              {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name.message}</p> : null}
            </div>
            <div>
              <Label htmlFor="phone">Телефон</Label>
              <Input
                id="phone"
                placeholder="+7 (900) 000-00-00"
                {...register("phone")}
                onChange={(event) => {
                  setValue("phone", maskPhone(event.target.value), { shouldValidate: true });
                }}
              />
              {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p> : null}
            </div>
          </div>

          <div className="grid gap-2 md:grid-cols-2">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="client@company.ru" {...register("email")} />
              {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email.message}</p> : null}
            </div>
            <div>
              <Label htmlFor="route">Маршрут</Label>
              <Input id="route" placeholder="Санкт-Петербург -> Москва" {...register("route")} />
              {errors.route ? <p className="mt-1 text-sm text-red-600">{errors.route.message}</p> : null}
            </div>
          </div>

          <div className="grid gap-2 md:grid-cols-3">
            <div>
              <Label htmlFor="cargoType">Тип груза</Label>
              <Input id="cargoType" placeholder="Продукты" {...register("cargoType")} />
              {errors.cargoType ? <p className="mt-1 text-sm text-red-600">{errors.cargoType.message}</p> : null}
            </div>
            <div>
              <Label htmlFor="weight">Вес</Label>
              <Input id="weight" placeholder="до 20 т" {...register("weight")} />
            </div>
            <div>
              <Label htmlFor="volume">Объем</Label>
              <Input id="volume" placeholder="до 82 м3" {...register("volume")} />
            </div>
          </div>

          <div>
            <Label htmlFor="comment">Комментарий</Label>
            <Textarea id="comment" placeholder="Особенности погрузки, срочность, окна доставки..." {...register("comment")} />
          </div>

          <input type="text" className="hidden" autoComplete="off" tabIndex={-1} {...register("honeypot")} />
          <input type="hidden" {...register("utmSource")} value={utm.utmSource} />
          <input type="hidden" {...register("utmMedium")} value={utm.utmMedium} />
          <input type="hidden" {...register("utmCampaign")} value={utm.utmCampaign} />
          <input type="hidden" {...register("utmTerm")} value={utm.utmTerm} />
          <input type="hidden" {...register("utmContent")} value={utm.utmContent} />
          <input type="hidden" {...register("source")} value={source} />

          <label className="flex items-start gap-3 text-sm text-slate-700">
            <Checkbox {...register("consentGiven")} />
            <span>
              Я согласен на обработку персональных данных согласно
              <Link href="/privacy-policy" className="ml-1 text-cyan-700 underline">
                Политике
              </Link>
              <span className="mx-1">и</span>
              <Link href="/personal-data-consent" className="text-cyan-700 underline">
                Согласию
              </Link>
              .
            </span>
          </label>
          {errors.consentGiven ? <p className="text-sm text-red-600">{errors.consentGiven.message}</p> : null}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Отправка..." : "Отправить заявку"}
          </Button>

          {serverMessage ? (
            <p className={isSuccess ? "text-sm text-emerald-700" : "text-sm text-red-600"}>{serverMessage}</p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
