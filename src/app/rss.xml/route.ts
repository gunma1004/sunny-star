import regions from "../../../data/regions.json";
import shops from "../../../data/shops.json";
import guides from "../../../data/guides.json";

export const dynamic = "force-static";

const BASE_URL = "https://sunny-star.co.kr";

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const pubDate = new Date().toUTCString();

  const items = [
    ...guides.map((g) => ({
      title: `${g.title} | Sunny Star`,
      link: `${BASE_URL}/guide/${g.slug}/`,
      description: g.description,
    })),
    ...regions.map((r) => ({
      title: `${r.sidoName} ${r.name} 마사지·홈테라피 안내 | Sunny Star`,
      link: `${BASE_URL}/${r.sido}/${r.sigungu}/`,
      description: r.feature,
    })),
    ...shops.map((s) => ({
      title: `${s.name} 코스 및 요금 안내 | Sunny Star`,
      link: `${BASE_URL}/shop/${s.slug}/`,
      description: `${s.name} 전체 코스·시간별 요금 및 권역별 문의 번호 안내`,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Sunny Star</title>
    <link>${BASE_URL}/</link>
    <description>서울·경기·인천 지역 제휴 테라피 코스·요금 및 이용 가이드</description>
    <language>ko</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
    ${items
      .map(
        (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
    </item>`
      )
      .join("")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}