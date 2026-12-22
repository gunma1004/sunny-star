import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sunny-star.co.kr"),
  title: {
    default: "Sunny Star | 서울·경기·인천 마사지·홈테라피 안내",
    template: "%s | Sunny Star",
  },
  description:
    "서울 강남·강서, 경기 수원·평택·김포·고양·안산, 인천 지역 제휴 테라피 코스 및 요금 비교 안내 플랫폼.",
  alternates: {
    canonical: "https://sunny-star.co.kr/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://sunny-star.co.kr/",
    siteName: "Sunny Star",
    title: "Sunny Star | 서울·경기·인천 마사지·홈테라피 안내",
    description:
      "오늘밤테라피·주주테라피·퀸즈홈테라피 코스별 가격과 지역별 이용 정보를 확인하세요.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sunny Star 서울·경기·인천 마사지·홈테라피 안내",
      },
    ],
  },
  verification: {
    google: "97_i9zGj0iuwUxRA4kglNwSg8esAZgvABBq_6S8m0hI",
  },
  other: {
    "naver-site-verification": "6b24b3d4383e2642425cc5766f89db194effda4b",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}