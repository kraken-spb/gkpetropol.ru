import { logger } from "@/server/logger";
import { listPublishedCases } from "@/server/repositories/case-repository";
import { listPublishedFaqItems } from "@/server/repositories/faq-repository";
import { listPublishedReviews } from "@/server/repositories/review-repository";
import { listPublishedServices } from "@/server/repositories/service-repository";

export async function getPublicHomepageData() {
  try {
    const [services, cases, reviews, faq] = await Promise.all([
      listPublishedServices(),
      listPublishedCases(),
      listPublishedReviews(),
      listPublishedFaqItems()
    ]);

    return { services, cases, reviews, faq };
  } catch (error) {
    logger.warn("Failed to load public data, returning empty fallback", {
      error: String(error)
    });

    return {
      services: [],
      cases: [],
      reviews: [],
      faq: []
    };
  }
}
