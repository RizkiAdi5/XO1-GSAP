import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { caseStudySlugs, type CaseStudyMeta, type CaseStudySlug } from "@/lib/case-studies";
import { locales } from "@/i18n/request";
import { buildMetadata } from "@/lib/seo";
import AtGlance from "@/components/ui/AtGlance";
import CaseStudyToc from "@/components/ui/CaseStudyToc";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    caseStudySlugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: "en" | "id"; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!caseStudySlugs.includes(slug as CaseStudySlug)) return {};

  const mod = (await import(`@/content/${locale}/work/${slug}.mdx`)) as {
    metadata: CaseStudyMeta;
  };

  return buildMetadata({
    locale,
    path: `/work/${slug}`,
    title: `${mod.metadata.title} — Rizki Adi Prasetyo`,
    description: mod.metadata.summary,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!caseStudySlugs.includes(slug as CaseStudySlug)) {
    notFound();
  }

  let mod: { default: React.ComponentType; metadata: CaseStudyMeta };
  try {
    mod = await import(`@/content/${locale}/work/${slug}.mdx`);
  } catch {
    notFound();
  }

  const { default: Content, metadata } = mod;

  const currentIndex = caseStudySlugs.indexOf(slug as CaseStudySlug);
  const nextSlug = caseStudySlugs[(currentIndex + 1) % caseStudySlugs.length];

  const header = (
    <>
      <div className={metadata.heroImage ? "md:flex md:items-start md:gap-10" : undefined}>
        <div className="md:flex-1">
          <p className="text-sm text-muted">
            {metadata.role} · {metadata.period}
            {metadata.team ? ` · ${metadata.team}` : ""}
          </p>
          <h1 className="mt-2 text-4xl text-ink md:text-6xl">{metadata.title}</h1>
          <p className="mt-4 text-lg text-muted">{metadata.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {metadata.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-ui border border-line px-2 py-1 text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          {metadata.liveUrl && (
            <a
              href={metadata.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-accent underline underline-offset-2"
            >
              View live →
            </a>
          )}
        </div>

        {metadata.heroImage && (
          <picture className="mt-6 block w-48 shrink-0 md:mt-0">
            <img src={metadata.heroImage.src} alt={metadata.heroImage.alt} className="w-full" />
          </picture>
        )}
      </div>

      {metadata.atGlance ? (
        <AtGlance items={metadata.atGlance} />
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-8 sm:grid-cols-4">
          {metadata.results.map((result) => (
            <p key={result} className="text-sm text-ink">
              {result}
            </p>
          ))}
        </div>
      )}

      <Content />

      <NextCaseStudyLink locale={locale} nextSlug={nextSlug} />
    </>
  );

  if (!metadata.toc) {
    return <article className="px-4 py-16 md:px-12 lg:px-24 xl:px-40 2xl:px-56">{header}</article>;
  }

  return (
    <article className="px-4 py-16 md:px-12 lg:px-24 xl:px-40 2xl:px-56">
      <div className="lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:items-start lg:gap-12">
        <CaseStudyToc items={metadata.toc} />
        <div>{header}</div>
      </div>
    </article>
  );
}

function NextCaseStudyLink({
  locale,
  nextSlug,
}: {
  locale: string;
  nextSlug: string;
}) {
  const t = useTranslations();
  return (
    <div className="mt-16 border-t border-line pt-8">
      <Link href={`/${locale}/work/${nextSlug}`} className="text-lg text-ink">
        {t("caseStudy.next")} →
      </Link>
    </div>
  );
}
