import type { Prisma } from "@prisma/client";

import { db } from "@/server/db";

export async function listAllPages() {
  return db.page.findMany({
    orderBy: { updatedAt: "desc" }
  });
}

export async function getPublishedPageBySlug(slug: string) {
  return db.page.findFirst({
    where: {
      slug,
      isPublished: true
    }
  });
}

export async function upsertPage(data: Prisma.PageUncheckedCreateInput) {
  return db.page.upsert({
    where: { slug: data.slug },
    create: data,
    update: {
      title: data.title,
      content: data.content,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      isPublished: data.isPublished
    }
  });
}
