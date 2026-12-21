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
    description: `${region.sidoName} ${region.name}(${region.subAreas.join(", ")}) 지역 마사지·홈테라피 제휴 업체 코스 및 요금표 안내. ${region.feature}`,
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

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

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
          <Link href="/" className="hover:underline">홈</Link> &gt;{" "}
          <span>{region.sidoName}</span> &gt;{" "}
          <strong className="text-slate-800">{region.name}</strong>
        </nav>

        <article>
          <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
            {region.sidoName} {region.name} 마사지·홈테라피 안내
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
            {region.feature}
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

          <section className="mt-10 space-y-8">
            <h2 className="text-xl font-bold text-slate-900">
              {region.name} 이용 가능 제휴 업체 및 코스 요금표
            </h2>

            {shops.map((shop) => (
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
        </article>
      </main>
    </>
  );
}