import { db } from "@/server/db";

export async function listFaqItems() {
  return db.fAQ.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function listPublishedFaqItems() {
  return db.fAQ.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" }
  });
}

type SaveFaqInput = {
  id?: string;
  question: string;
  answer: string;
  sortOrder: number;
  isPublished: boolean;
};

export async function saveFaqItem(data: SaveFaqInput) {
  if (data.id) {
    return db.fAQ.update({
      where: { id: data.id },
      data: {
        question: data.question,
        answer: data.answer,
        sortOrder: data.sortOrder,
        isPublished: data.isPublished
      }
    });
  }

  return db.fAQ.create({
    data: {
      question: data.question,
      answer: data.answer,
      sortOrder: data.sortOrder,
      isPublished: data.isPublished
    }
  });
}
