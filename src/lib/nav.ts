export interface NavSubItem {
  name: string;
  href: string;
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavSubItem[];
}

export const DEFAULT_NAV_LINKS: NavItem[] = [
  { name: "Trang chủ", href: "/" },
  {
    name: "Giới thiệu",
    href: "/gioi-thieu",
    children: [
      { name: "Tổng quan doanh nghiệp", href: "/gioi-thieu" },
      { name: "Sơ đồ tổ chức", href: "/so-do-to-chuc" },
      { name: "Lĩnh vực hoạt động", href: "/linh-vuc-hoat-dong" },
    ],
  },
  { name: "Công trình", href: "/cong-trinh" },
  { name: "Tin tức", href: "/tin-tuc" },
  { name: "Tuyển dụng", href: "/tuyen-dung" },
  { name: "Liên hệ", href: "/lien-he" },
];

/**
 * Parse header navigation JSON from settings and ensure legacy default "Giới thiệu"
 * dropdowns (containing only Tổng quan & Lĩnh vực hoạt động) automatically include
 * the new "Sơ đồ tổ chức" route.
 */
export function parseHeaderNavItems(navItemsJson?: string): NavItem[] {
  if (!navItemsJson) {
    return DEFAULT_NAV_LINKS;
  }

  try {
    const parsed = JSON.parse(navItemsJson);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_NAV_LINKS;
    }

    const hasOrgChart = parsed.some(
      (item: NavItem) =>
        item.href === "/so-do-to-chuc" ||
        item.children?.some((sub) => sub.href === "/so-do-to-chuc")
    );
    if (hasOrgChart) {
      return parsed;
    }

    return parsed.map((item: NavItem) => {
      if (
        item.href === "/gioi-thieu" &&
        Array.isArray(item.children) &&
        item.children.length === 2 &&
        item.children.some((c) => c.href === "/gioi-thieu") &&
        item.children.some((c) => c.href === "/linh-vuc-hoat-dong")
      ) {
        return {
          ...item,
          children: [
            item.children[0],
            { name: "Sơ đồ tổ chức", href: "/so-do-to-chuc" },
            item.children[1],
          ],
        };
      }
      return item;
    });
  } catch {
    return DEFAULT_NAV_LINKS;
  }
}

