import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  title: "박창윤 | HRD Architect Portfolio",
  description:
    "교육, 조직문화, Agile, AI를 사업 성과로 연결해 온 HRD Architect 박창윤의 커리어 중심 포트폴리오.",
  metadataBase: new URL(getSiteUrl()),
  openGraph: {
    title: "박창윤 | HRD Architect Portfolio",
    description:
      "커리어 서사와 변화관리 성과, 그리고 계속 확장되는 HRD 실험 앱을 한 허브에서 보여주는 포트폴리오.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "박창윤 | HRD Architect Portfolio",
    description:
      "교육, 조직문화, Agile, AI를 사업 성과로 연결해 온 HRD Architect의 커리어 포트폴리오",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full scroll-smooth">
      <body className="min-h-full bg-[var(--paper)] text-[var(--ink)] antialiased">
        <div className="relative min-h-screen overflow-x-hidden">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
