import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import guides from "../../../../data/guides.json";
import regions from "../../../../data/regions.json";
import JsonLd from "../../../components/JsonLd";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};

  const url = `https://sunny-star.co.kr/guide/${guide.slug}/`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${guide.title} | Sunny Star`,
      description: guide.description,
      url,
      type: "article",
      images: ["/og-image.png"],
    },
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const relatedRegions = guide.relatedRegions
    .map((key) => regions.find((r) => `${r.sido}/${r.sigungu}` === key))
    .filter((r): r is (typeof regions)[number] => Boolean(r));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    mainEntityOfPage: `https://sunny-star.co.kr/guide/${guide.slug}/`,
    publisher: {
      "@type": "Organization",
      name: "Sunny Star",
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-slate-900">
            Sunny Star
          </Link>
          <Link
            href="/guide/"
            className="text-sm text-slate-600 hover:text-slate-900"
          >
            가이드 목록
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <nav aria-label="현재 위치" className="mb-4 text-xs text-slate-500">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          &gt;{" "}
          <Link href="/guide/" className="hover:underline">
            이용 가이드
          </Link>{" "}
          &gt; <strong className="text-slate-800">{guide.title}</strong>
        </nav>

        <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
          <p className="text-xs text-slate-500">작성일: {guide.publishedAt}</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
            {guide.description}
          </p>

          <div className="mt-8 space-y-6">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 md:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold text-slate-900">
            관련 지역 바로가기
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {relatedRegions.map((r) => (
              <Link
                key={`${r.sido}/${r.sigungu}`}
                href={`/${r.sido}/${r.sigungu}/`}
                className="rounded-full border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:border-amber-500 hover:text-amber-700"
              >
                {r.sidoName} {r.name} 안내
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}