import type { Metadata } from "next";

export const SITE_URL = "https://rizkiadi.space";
export const SITE_NAME = "Rizki Adi Prasetyo";

type Locale = "en" | "id";

const OG_IMAGE = { url: "/images/neta2.png", width: 870, height: 766 };

/**
 * Shared metadata shape for every page: canonical + en/id hreflang
 * alternates, Open Graph and Twitter card. `path` is locale-less
 * (e.g. "/work/ams-assistant", "" for home).
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/en${path}`,
        id: `${SITE_URL}/id${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
