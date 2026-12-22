import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import regions from "../../../../data/regions.json";
import shops from "../../../../data/shops.json";
import JsonLd from "../../../components/JsonLd";

type Props = {
  params: Promise<{ sido: string; sigungu: string }>;
};

type LocalPlace = {
  name: string;
  category: string;
  area: string;
  hours: string;
};

const NEARBY_REGIONS: Record<string, string[]> = {
  "seoul/gangnam": ["seoul/gangseo", "gyeonggi/suwon"],
  "seoul/gangseo": ["seoul/gangnam", "gyeonggi/gimpo", "gyeonggi/goyang"],
  "gyeonggi/suwon": ["gyeonggi/pyeongtaek", "gyeonggi/ansan"],
  "gyeonggi/pyeongtaek": ["gyeonggi/suwon", "gyeonggi/ansan"],
  "gyeonggi/gimpo": ["gyeonggi/goyang", "incheon/all", "seoul/gangseo"],
  "gyeonggi/goyang": ["gyeonggi/gimpo", "seoul/gangseo"],
  "gyeonggi/ansan": ["gyeonggi/suwon", "incheon/all"],
  "incheon/all": ["gyeonggi/gimpo", "gyeonggi/ansan", "seoul/gangseo"],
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
      title: `${region.title} | Sunny Star`,
      description: region.feature,
      url,
      images: ["/og-image.png"],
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

  const nearbyKeys = NEARBY_REGIONS[`${region.sido}/${region.sigungu}`] ?? [];
  const nearbyList = nearbyKeys
    .map((key) => regions.find((r) => `${r.sido}/${r.sigungu}` === key))
    .filter((r): r is (typeof regions)[number] => Boolean(r));

  const localPlaces = Array.isArray(
    (region as { localPlaces?: LocalPlace[] }).localPlaces
  )
    ? ((region as { localPlaces?: LocalPlace[] }).localPlaces ?? [])
    : [];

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
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <Link href="/guide/" className="hover:text-slate-900">
              이용 가이드
            </Link>
            <Link href="/" className="hover:text-slate-900">
              전체 지역 보기
            </Link>
          </div>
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

          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              {region.name} 이용 가능 제휴 업체
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {orderedShops.map((shop) => {
                const contact =
                  shop.phonesBySido?.[
                    region.sido as keyof typeof shop.phonesBySido
                  ] ?? {
                    phone: shop.phone,
                    telHref: shop.telHref,
                  };

                return (
                  <div
                    key={shop.slug}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        <Link
                          href={`/shop/${shop.slug}/`}
                          className="hover:text-amber-600"
                        >
                          {shop.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {region.sidoName} {region.name} 상담 · 총{" "}
                        {shop.courses.length}개 코스
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                        {shop.courses.slice(0, 3).map((course) => (
                          <li key={course.title}>
                            {course.title} ({course.options[0].duration}{" "}
                            {course.options[0].price.toLocaleString()}원~)
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-col gap-2">
                      <a
                        href={contact.telHref}
                        className="rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-amber-600"
                      >
                        전화 문의 {contact.phone}
                      </a>
                      <Link
                        href={`/shop/${shop.slug}/`}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm text-slate-700 hover:bg-slate-50"
                      >
                        전체 요금표 보기
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {localPlaces.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-2 text-xl font-bold text-slate-900">
                {region.name} 지역 내 참고 업체 안내
              </h2>
              <p className="mb-4 text-xs text-slate-500">
                네이버 플레이스 공개 정보 기준 참고용 목록이며, 전화번호는 제외하고 정리했습니다.
              </p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {localPlaces.map((place) => (
                  <div
                    key={`${place.name}-${place.area}`}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        {place.name}
                      </h3>
                      <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                        {place.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {place.area} · {place.hours}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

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

          <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-slate-900">
              인접 지역 및 이용 가이드
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {nearbyList.map((target) => (
                <Link
                  key={`${target.sido}/${target.sigungu}`}
                  href={`/${target.sido}/${target.sigungu}/`}
                  className="rounded-full border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:border-amber-500 hover:text-amber-700"
                >
                  {target.sidoName} {target.name}
                </Link>
              ))}
              <Link
                href="/guide/"
                className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
              >
                테라피 이용 가이드 보기
              </Link>
            </div>
          </section>
        </article>
      </main>

      <footer className="mt-10 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <p>© 2026 Sunny Star (sunny-star.co.kr)</p>
      </footer>
    </>
  );
}