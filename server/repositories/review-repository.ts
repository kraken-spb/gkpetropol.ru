import { db } from "@/server/db";

export async function listReviews() {
  return db.review.findMany({ orderBy: { updatedAt: "desc" } });
}

export async function listPublishedReviews() {
  return db.review.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" }
  });
}

type SaveReviewInput = {
  id?: string;
  authorName: string;
  companyName?: string | null;
  text: string;
  rating: number;
  isPublished: boolean;
};

export async function saveReview(data: SaveReviewInput) {
  if (data.id) {
    return db.review.update({
      where: { id: data.id },
      data: {
        authorName: data.authorName,
        companyName: data.companyName ?? null,
        text: data.text,
        rating: data.rating,
        isPublished: data.isPublished
      }
    });
  }

  return db.review.create({
    data: {
      authorName: data.authorName,
      companyName: data.companyName ?? null,
      text: data.text,
      rating: data.rating,
      isPublished: data.isPublished
    }
  });
}
