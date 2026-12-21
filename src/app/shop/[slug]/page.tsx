import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import shops from "../../../../data/shops.json";
import regions from "../../../../data/regions.json";
import JsonLd from "../../../components/JsonLd";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return shops.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const shop = shops.find((s) => s.slug === slug);
  if (!shop) return {};

  const url = `https://sunny-star.co.kr/shop/${shop.slug}/`;
  return {
    title: `${shop.name} 코스·가격 안내`,
    description: `${shop.name}(${shop.phone}) 서울·경기·인천 전 지역 코스별 시간 및 요금 안내.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${shop.name} 코스·가격 안내 | Sunny Star`,
      description: `${shop.name} 관리 코스 및 예약 전화번호(${shop.phone}) 안내.`,
      url,
    },
  };
}

export default async function ShopPage({ params }: Props) {
  const { slug } = await params;
  const shop = shops.find((s) => s.slug === slug);
  if (!shop) notFound();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: shop.name,
    telephone: shop.phone,
    url: `https://sunny-star.co.kr/shop/${shop.slug}/`,
    areaServed: regions.map((r) => `${r.sidoName} ${r.name}`),
  };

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
        name: shop.name,
        item: `https://sunny-star.co.kr/shop/${shop.slug}/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-slate-900">
            Sunny Star
          </Link>
          <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">
            메인으로
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 pb-24">
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <h1 className="text-2xl font-bold text-slate-900">{shop.name}</h1>
          <p className="mt-2 text-sm text-slate-600">
            예약·상담 전화:{" "}
            <a
              href={shop.telHref}
              className="font-bold text-amber-600 hover:underline"
            >
              {shop.phone}
            </a>
          </p>

          <section className="mt-6">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              전체 코스 및 요금표
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <th className="px-4 py-3 font-semibold">코스명</th>
                    <th className="px-4 py-3 font-semibold">시간</th>
                    <th className="px-4 py-3 font-semibold">요금</th>
                  </tr>
                </thead>
                <tbody>
                  {shop.courses.flatMap((course) =>
                    course.options.map((opt, idx) => (
                      <tr
                        key={`${course.title}-${opt.duration}`}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="px-4 py-3 font-medium text-slate-900">
                          {idx === 0 ? (
                            <>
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
                            </>
                          ) : (
                            <span className="sr-only">{course.title}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          {opt.duration}
                        </td>
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {opt.price.toLocaleString()}원
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-8 border-t border-slate-100 pt-6">
            <h2 className="mb-3 text-base font-bold text-slate-900">
              이용 가능 지역
            </h2>
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <Link
                  key={`${r.sido}-${r.sigungu}`}
                  href={`/${r.sido}/${r.sigungu}/`}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-700 hover:border-amber-500 hover:text-amber-600"
                >
                  {r.sidoName} {r.name}
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <div className="fixed right-0 bottom-0 left-0 border-t border-slate-200 bg-white p-3 md:hidden">
        <a
          href={shop.telHref}
          className="block w-full rounded-xl bg-amber-500 py-3 text-center text-sm font-bold text-white"
        >
          {shop.name} 전화 연결 ({shop.phone})
        </a>
      </div>
    </>
  );
}