import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import regions from "../../../../data/regions.json";
import shops from "../../../../data/shops.json";
import JsonLd from "../../../components/JsonLd";

type Props = {
  params: Promise<{ sido: string; sigungu: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({
    sido: r.sido,
    sigungu: r.sigungu,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sido, sigungu } = await params;
  const region = regions.find((r) => r.sido === sido && r.sigungu === sigungu);
  if (!region) return {};

  const url = `https://sunny-star.co.kr/${region.sido}/${region.sigungu}/`;
  return {
    title: region.title,
    description: `${region.sidoName} ${region.name}(${region.subAreas.join(", ")}) 마사지·홈테라피 안내. ${region.feature}`,
    alternates: { canonical: url },
    openGraph: {
      title: region.title,
      description: region.feature,
      url,
    },
  };
}

export default async function RegionPage({ params }: Props) {
  const { sido, sigungu } = await params;
  const region = regions.find((r) => r.sido === sido && r.sigungu === sigungu);
  if (!region) notFound();

  const orderedShops = region.shopOrder
    .map((slug) => shops.find((s) => s.slug === slug))
    .filter((s): s is (typeof shops)[number] => Boolean(s));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "홈",
        item: "https://sunny-star.co.kr/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${region.sidoName} ${region.name}`,
        item: `https://sunny-star.co.kr/${region.sido}/${region.sigungu}/`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: region.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-slate-900">
            Sunny Star
          </Link>
          <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">
            전체 지역 보기
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <nav aria-label="현재 위치" className="mb-4 text-xs text-slate-500">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          &gt; <span>{region.sidoName}</span> &gt;{" "}
          <strong className="text-slate-800">{region.name}</strong>
        </nav>

        <article>
          <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
            {region.sidoName} {region.name} 마사지·홈테라피 안내
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
            {region.intro}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {region.subAreas.map((area) => (
              <span
                key={area}
                className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {area}
              </span>
            ))}
          </div>

          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="text-sm font-bold text-amber-800">
                {region.name} 추천 코스
              </h2>
              <p className="mt-1.5 text-lg font-bold text-slate-900">
                {region.recommendedCourse}
              </p>
              <p className="mt-2 text-sm text-slate-700">
                {region.recommendedReason}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-bold text-slate-900">
                {region.name} 이용 체크 포인트
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700">
                {region.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-10 space-y-8">
            <h2 className="text-xl font-bold text-slate-900">
              {region.name} 이용 가능 제휴 업체 및 코스 요금표
            </h2>

            {orderedShops.map((shop) => (
              <div
                key={shop.slug}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      <Link
                        href={`/shop/${shop.slug}/`}
                        className="hover:text-amber-600"
                      >
                        {shop.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {region.sidoName} {region.name} 전 지역 문의 가능
                    </p>
                  </div>
                  <a
                    href={shop.telHref}
                    className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-white hover:bg-amber-600"
                  >
                    {shop.phone}
                  </a>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                        <th className="px-3 py-2 font-semibold">코스명</th>
                        <th className="px-3 py-2 font-semibold">시간 및 요금</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shop.courses.map((course) => (
                        <tr
                          key={course.title}
                          className="border-b border-slate-100 last:border-0"
                        >
                          <td className="px-3 py-2.5 font-medium text-slate-900">
                            {course.title}
                            {course.recommended && (
                              <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold text-amber-700">
                                추천
                              </span>
                            )}
                            {"note" in course && course.note && (
                              <div className="text-xs font-normal text-slate-500">
                                {course.note}
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 text-slate-700">
                            {course.options
                              .map(
                                (opt) =>
                                  `${opt.duration} ${opt.price.toLocaleString()}원`
                              )
                              .join(" / ")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>

          <section className="mt-12">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              {region.name} 자주 묻는 질문
            </h2>
            <div className="space-y-3">
              {region.faq.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-sm font-bold text-slate-900 md:text-base">
                    Q. {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  );
}