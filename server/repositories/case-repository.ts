import { db } from "@/server/db";

export async function listCases() {
  return db.case.findMany({ orderBy: { updatedAt: "desc" } });
}

export async function listPublishedCases() {
  return db.case.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" }
  });
}

type SaveCaseInput = {
  id?: string;
  slug: string;
  title: string;
  description: string;
  route: string;
  cargoType: string;
  result: string;
  image?: string | null;
  isPublished: boolean;
};

export async function saveCase(data: SaveCaseInput) {
  if (data.id) {
    return db.case.update({
      where: { id: data.id },
      data: {
        slug: data.slug,
        title: data.title,
        description: data.description,
        route: data.route,
        cargoType: data.cargoType,
        result: data.result,
        image: data.image ?? null,
        isPublished: data.isPublished
      }
    });
  }

  return db.case.create({
    data: {
      slug: data.slug,
      title: data.title,
      description: data.description,
      route: data.route,
      cargoType: data.cargoType,
      result: data.result,
      image: data.image ?? null,
      isPublished: data.isPublished
    }
  });
}
