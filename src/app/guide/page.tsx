import type { Metadata } from "next";
import Link from "next/link";
import guides from "../../../data/guides.json";

export const metadata: Metadata = {
  title: "테라피 이용 가이드",
  description:
    "타이·아로마·스웨디시 차이, 처음 이용 전 체크리스트, 코스 시간대별 추천 기준 등 Sunny Star 이용 가이드를 모았습니다.",
  alternates: { canonical: "https://sunny-star.co.kr/guide/" },
  openGraph: {
    title: "테라피 이용 가이드 | Sunny Star",
    description:
      "코스 선택법과 예약 전 체크사항을 한눈에 확인하세요.",
    url: "https://sunny-star.co.kr/guide/",
    images: ["/og-image.png"],
  },
};

export default function GuideIndexPage() {
  return (
    <>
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
          &gt; <strong className="text-slate-800">이용 가이드</strong>
        </nav>

        <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
          테라피 이용 가이드
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          코스 차이 비교부터 예약 전 확인 사항까지 실용적인 정보를 정리했습니다.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guide/${guide.slug}/`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-amber-400"
            >
              <div>
                <p className="text-xs text-slate-500">{guide.publishedAt}</p>
                <h2 className="mt-2 text-base font-bold text-slate-900">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {guide.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-amber-600">
                가이드 읽기 →
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}