export interface NavSubItem {
  name: string;
  href: string;
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavSubItem[];
}

export const DEFAULT_ABOUT_CHILDREN: NavSubItem[] = [
  { name: "Tổng quan doanh nghiệp", href: "/gioi-thieu" },
  { name: "Sơ đồ tổ chức", href: "/so-do-to-chuc" },
  { name: "Lĩnh vực hoạt động", href: "/linh-vuc-hoat-dong" },
];

export const DEFAULT_NAV_LINKS: NavItem[] = [
  { name: "Trang chủ", href: "/" },
  {
    name: "Giới thiệu",
    href: "/gioi-thieu",
    children: DEFAULT_ABOUT_CHILDREN,
  },
  { name: "Công trình", href: "/cong-trinh" },
  { name: "Tin tức", href: "/tin-tuc" },
  { name: "Tuyển dụng", href: "/tuyen-dung" },
  { name: "Liên hệ", href: "/lien-he" },
];

/**
 * Parse header navigation JSON from settings and ensure legacy default "Giới thiệu"
 * dropdowns (before Admin explicitly saves custom menus) include "/so-do-to-chuc".
 */
export function parseHeaderNavItems(
  navItemsJson?: string,
  aboutMenuCustomized?: boolean | string
): NavItem[] {
  if (!navItemsJson) {
    return DEFAULT_NAV_LINKS;
  }

  try {
    const parsed = JSON.parse(navItemsJson);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_NAV_LINKS;
    }

    const isCustomized = aboutMenuCustomized === true || aboutMenuCustomized === "true";
    if (isCustomized) {
      return parsed;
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

export function findAboutNavIndex(navItems: NavItem[]): number {
  const byHref = navItems.findIndex((item) => item.href === "/gioi-thieu");
  if (byHref >= 0) return byHref;
  return navItems.findIndex((item) => item.name.toLowerCase().includes("giới thiệu"));
}
