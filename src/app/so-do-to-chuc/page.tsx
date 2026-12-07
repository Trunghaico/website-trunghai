import type { Metadata } from "next";
import { db } from "@/lib/db";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrgChartPageClient from "@/components/OrgChartPageClient";

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await db.getSettings();

  return {
    title: `SƠ ĐỒ TỔ CHỨC | ${settings.name}`,
    description:
      "Sơ đồ tổ chức và mô hình quản trị hệ thống của Công ty Cổ phần Xây dựng và Đầu tư Trung Hải: Hội đồng Quản trị, Ban Kiểm soát nội bộ, Ban Tổng Giám đốc, 6 Ban chuyên môn và các công ty thành viên.",
    keywords: [
      "sơ đồ tổ chức Trung Hải",
      "mô hình quản trị hệ thống Trung Hải",
      "cơ cấu tổ chức Trung Hải",
      "ban lãnh đạo Trung Hải",
      "Chủ tịch Văn Phú Thành",
      "Tổng Giám đốc Nguyễn Anh Minh",
      "Công ty Cổ phần Xây dựng và Đầu tư Trung Hải",
    ],
    alternates: {
      canonical: "https://trunghaico.vn/so-do-to-chuc",
    },
    openGraph: {
      title: `SƠ ĐỒ TỔ CHỨC | ${settings.name}`,
      description:
        "Sơ đồ tổ chức và mô hình quản trị hệ thống của Công ty Cổ phần Xây dựng và Đầu tư Trung Hải.",
      url: "https://trunghaico.vn/so-do-to-chuc",
      siteName: settings.name,
      locale: "vi_VN",
      type: "website",
      images: [
        {
          url: "/logo.png",
          width: 1200,
          height: 630,
          alt: "Sơ đồ tổ chức Trung Hải",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `SƠ ĐỒ TỔ CHỨC | ${settings.name}`,
      description:
        "Sơ đồ tổ chức và mô hình quản trị hệ thống của Trung Hải.",
      images: ["/logo.png"],
    },
  };
}

export default async function SoDoToChucPage() {
  const settings = await db.getSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://trunghaico.vn/so-do-to-chuc/#webpage",
        url: "https://trunghaico.vn/so-do-to-chuc",
        name: `SƠ ĐỒ TỔ CHỨC | ${settings.name}`,
        description:
          "Sơ đồ tổ chức và mô hình quản trị hệ thống của Công ty Cổ phần Xây dựng và Đầu tư Trung Hải.",
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://trunghaico.vn/#website",
          url: "https://trunghaico.vn",
          name: "Trung Hải",
        },
        inLanguage: "vi-VN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://trunghaico.vn/so-do-to-chuc/#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: "https://trunghaico.vn",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Giới thiệu",
            item: "https://trunghaico.vn/gioi-thieu",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Sơ đồ tổ chức",
            item: "https://trunghaico.vn/so-do-to-chuc",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-[#3e4095] selection:text-white">
        <Header
          settings={settings}
          hotline={settings.hotline || settings.phone}
          phoneDisplay={settings.phone}
          address={settings.address}
          email={settings.email}
        />
        <main className="flex-1">
          <OrgChartPageClient settings={settings} />
        </main>
        <Footer settings={settings} />
      </div>
    </>
  );
}

