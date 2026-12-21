import Link from "next/link";
import regions from "../../data/regions.json";
import shops from "../../data/shops.json";
import JsonLd from "../components/JsonLd";

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sunny Star",
    url: "https://sunny-star.co.kr/",
  };

  return (
    <>
      <JsonLd data={websiteSchema} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-slate-900">
            Sunny Star
          </Link>
          <nav aria-label="주요 메뉴" className="flex gap-4 text-sm text-slate-600">
            <a href="#regions" className="hover:text-slate-900">지역 안내</a>
            <a href="#shops" className="hover:text-slate-900">제휴 업체</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <section className="mb-12 rounded-2xl bg-slate-900 p-8 text-white">
          <h1 className="text-2xl font-bold md:text-3xl">
            서울·경기·인천 마사지·홈테라피 안내
          </h1>
          <p className="mt-3 text-sm text-slate-300 md:text-base">
            강남·강서, 수원·평택·김포·고양·안산, 인천 핵심 권역의 제휴 업체 3곳의
            코스와 요금표를 한눈에 비교하고 바로 전화로 문의할 수 있습니다.
          </p>
        </section>

        <section id="regions" className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-slate-900">지역별 안내</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {regions.map((region) => (
              <Link
                key={`${region.sido}-${region.sigungu}`}
                href={`/${region.sido}/${region.sigungu}/`}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-amber-500 hover:shadow-sm"
              >
                <div className="text-xs font-medium text-amber-600">
                  {region.sidoName}
                </div>
                <div className="mt-1 text-lg font-bold text-slate-900">
                  {region.name}
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                  {region.subAreas.join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section id="shops">
          <h2 className="mb-4 text-xl font-bold text-slate-900">제휴 업체 안내</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {shops.map((shop) => (
              <article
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
                  <p className="mt-1 text-sm text-slate-500">
                    총 {shop.courses.length}개 관리 코스 운영
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-slate-700">
                    {shop.courses.slice(0, 3).map((c) => (
                      <li key={c.title}>
                        {c.title} ({c.options[0].duration}{" "}
                        {c.options[0].price.toLocaleString()}원~)
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={shop.telHref}
                    className="rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-amber-600"
                  >
                    전화 문의 {shop.phone}
                  </a>
                  <Link
                    href={`/shop/${shop.slug}/`}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm text-slate-700 hover:bg-slate-50"
                  >
                    전체 코스·가격표 보기
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Sunny Star (sunny-star.co.kr)</p>
      </footer>
    </>
  );
}