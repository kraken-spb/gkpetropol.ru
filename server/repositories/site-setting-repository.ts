import { db } from "@/server/db";

type SiteSettingEntry = {
  key: string;
  value: string;
};

export async function listSiteSettings() {
  return db.siteSetting.findMany({
    orderBy: { key: "asc" }
  });
}

export async function getSiteSettingsMap(keys?: string[]) {
  const items = await db.siteSetting.findMany({
    where: keys?.length
      ? {
          key: {
            in: keys
          }
        }
      : undefined
  });

  return items.reduce<Record<string, string>>((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}

export async function upsertSiteSettings(entries: SiteSettingEntry[]) {
  if (!entries.length) return [];

  return db.$transaction(
    entries.map((entry) =>
      db.siteSetting.upsert({
        where: { key: entry.key },
        create: { key: entry.key, value: entry.value },
        update: { value: entry.value }
      })
    )
  );
}
