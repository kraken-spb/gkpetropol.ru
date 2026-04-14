import type { Prisma } from "@prisma/client";

import { db } from "@/server/db";

export async function listPublishedServices() {
  return db.service.findMany({
    where: { isPublished: true },
    orderBy: { title: "asc" }
  });
}

export async function listAllServices() {
  return db.service.findMany({
    orderBy: { updatedAt: "desc" }
  });
}

export async function getServiceBySlug(slug: string) {
  return db.service.findFirst({
    where: {
      slug,
      isPublished: true
    }
  });
}

export async function upsertService(data: Prisma.ServiceUncheckedCreateInput) {
  return db.service.upsert({
    where: { slug: data.slug },
    create: data,
    update: {
      title: data.title,
      shortDescription: data.shortDescription,
      fullDescription: data.fullDescription,
      isPublished: data.isPublished,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription
    }
  });
}
