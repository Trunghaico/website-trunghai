"use client";

import { useState } from "react";
import {
  Building2,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  Link2,
  Network,
  ListTree,
  Eye,
  Loader2,
  Users,
  Layers,
} from "lucide-react";
import { CompanySettings } from "@/types";
import {
  NavItem,
  NavSubItem,
  DEFAULT_ABOUT_CHILDREN,
  parseHeaderNavItems,
  findAboutNavIndex,
} from "@/lib/nav";
import {
  OrgChartData,
  ManagementModelData,
  AboutSubTabsConfig,
  orgChartData as DEFAULT_ORG_CHART,
  managementModelData as DEFAULT_MANAGEMENT_MODEL,
  defaultAboutSubTabs,
  parseOrgChartData,
  parseManagementModelData,
  parseAboutSubTabs,
  SubsidiaryCompany,
} from "@/data/orgChartData";

interface AdminAboutEditorProps {
  settings: CompanySettings;
  onSave: (updated: Partial<CompanySettings>) => Promise<void>;
  isSaving: boolean;
}

const QUICK_ROUTES = [
  { label: "Tổng quan doanh nghiệp", href: "/gioi-thieu" },
  { label: "Sơ đồ tổ chức", href: "/so-do-to-chuc" },
  { label: "Lĩnh vực hoạt động", href: "/linh-vuc-hoat-dong" },
  { label: "Công trình", href: "/cong-trinh" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Tuyển dụng", href: "/tuyen-dung" },
  { label: "Liên hệ", href: "/lien-he" },
];

export default function AdminAboutEditor({
  settings,
  onSave,
  isSaving,
}: AdminAboutEditorProps) {
  const [innerTab, setInnerTab] = useState<"submenu" | "orgchart" | "model">("submenu");

  // 1. Submenu Dropdown Items under "Giới thiệu" in Header
  const initialNav = parseHeaderNavItems(
    settings.headerNavItemsJson,
    settings.aboutMenuCustomized
  );
  const initialAboutIdx = findAboutNavIndex(initialNav);
  const initialAboutItem: NavItem =
    initialAboutIdx >= 0
      ? initialNav[initialAboutIdx]
      : { name: "Giới thiệu", href: "/gioi-thieu", children: DEFAULT_ABOUT_CHILDREN };

  const [aboutName, setAboutName] = useState<string>(initialAboutItem.name || "Giới thiệu");
  const [aboutHref, setAboutHref] = useState<string>(initialAboutItem.href || "/gioi-thieu");
  const [subItems, setSubItems] = useState<NavSubItem[]>(
    initialAboutItem.children && initialAboutItem.children.length > 0
      ? initialAboutItem.children
      : DEFAULT_ABOUT_CHILDREN
  );

  // 2. Sub-tabs inside /so-do-to-chuc page
  const [subTabsConfig, setSubTabsConfig] = useState<AboutSubTabsConfig>(() =>
    parseAboutSubTabs(settings.aboutSubTabsJson)
  );

  // 3. Org chart structured data
  const [orgData, setOrgData] = useState<OrgChartData>(() =>
    parseOrgChartData(settings.orgChartJson)
  );

  // 4. Management model data
  const [modelData, setModelData] = useState<ManagementModelData>(() =>
    parseManagementModelData(settings.managementModelJson)
  );

  // --- Submenu Handlers ---
  const handleAddSubItem = () => {
    setSubItems((prev) => [...prev, { name: "Menu con mới", href: "/gioi-thieu" }]);
  };

  const handleUpdateSubItem = (idx: number, field: "name" | "href", value: string) => {
    setSubItems((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  };

  const handleMoveSubItem = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= subItems.length) return;
    setSubItems((prev) => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const handleDeleteSubItem = (idx: number) => {
    setSubItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleResetSubmenu = () => {
    if (confirm("Khôi phục danh sách menu con Giới thiệu về mặc định ban đầu?")) {
      setAboutName("Giới thiệu");
      setAboutHref("/gioi-thieu");
      setSubItems(DEFAULT_ABOUT_CHILDREN);
      setSubTabsConfig(defaultAboutSubTabs);
    }
  };

  // --- Department & Member Handlers for Org Chart ---
  const handleUpdateDepartmentName = (deptIdx: number, name: string) => {
    setOrgData((prev) => {
      const depts = [...prev.departments];
      depts[deptIdx] = { ...depts[deptIdx], name };
      return { ...prev, departments: depts };
    });
  };

  const handleAddDepartment = () => {
    setOrgData((prev) => ({
      ...prev,
      departments: [
        ...prev.departments,
        {
          id: `ban-${Date.now()}`,
          name: "BAN CHUYÊN MÔN MỚI",
          members: [{ name: "Họ và tên", role: "Trưởng ban" }],
        },
      ],
    }));
  };

  const handleDeleteDepartment = (deptIdx: number) => {
    if (orgData.departments.length <= 1) return;
    setOrgData((prev) => ({
      ...prev,
      departments: prev.departments.filter((_, i) => i !== deptIdx),
    }));
  };

  const handleUpdateDeptMember = (
    deptIdx: number,
    memberIdx: number,
    field: "name" | "role",
    value: string
  ) => {
    setOrgData((prev) => {
      const depts = [...prev.departments];
      const members = [...depts[deptIdx].members];
      members[memberIdx] = { ...members[memberIdx], [field]: value };
      depts[deptIdx] = { ...depts[deptIdx], members };
      return { ...prev, departments: depts };
    });
  };

  const handleAddDeptMember = (deptIdx: number) => {
    setOrgData((prev) => {
      const depts = [...prev.departments];
      depts[deptIdx] = {
        ...depts[deptIdx],
        members: [...depts[deptIdx].members, { name: "Nhân sự mới", role: "Phó ban" }],
      };
      return { ...prev, departments: depts };
    });
  };

  const handleDeleteDeptMember = (deptIdx: number, memberIdx: number) => {
    setOrgData((prev) => {
      const depts = [...prev.departments];
      depts[deptIdx] = {
        ...depts[deptIdx],
        members: depts[deptIdx].members.filter((_, i) => i !== memberIdx),
      };
      return { ...prev, departments: depts };
    });
  };

  // --- Save All About Configurations ---
  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const currentNav = parseHeaderNavItems(
      settings.headerNavItemsJson,
      settings.aboutMenuCustomized
    );
    const aboutIdx = findAboutNavIndex(currentNav);
    const updatedAboutItem: NavItem = {
      name: aboutName.trim() || "Giới thiệu",
      href: aboutHref.trim() || "/gioi-thieu",
      children: subItems.length > 0 ? subItems : undefined,
    };

    const nextNav = [...currentNav];
    if (aboutIdx >= 0) {
      nextNav[aboutIdx] = updatedAboutItem;
    } else {
      nextNav.splice(1, 0, updatedAboutItem);
    }

    await onSave({
      headerNavItemsJson: JSON.stringify(nextNav),
      aboutMenuCustomized: true,
      aboutSubTabsJson: JSON.stringify(subTabsConfig),
      orgChartJson: JSON.stringify(orgData),
      managementModelJson: JSON.stringify(modelData),
    });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#3e4095]" />
            <span>Quản Lý Menu Giới Thiệu &amp; Các Thanh Menu Con</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Chỉnh sửa danh sách thanh menu con dưới mục Giới thiệu, nhãn tab trang Sơ đồ tổ chức và dữ liệu bộ máy nhân sự
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSubmit()}
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[3px] bg-[#3e4095] hover:bg-[#2d2f70] text-white text-xs font-bold transition-all shadow-sm cursor-pointer disabled:opacity-60 shrink-0"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{isSaving ? "Đang lưu..." : "Lưu Cấu Hình Giới Thiệu"}</span>
        </button>
      </div>

      {/* Inner Sub-tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-[4px] border border-slate-200 shadow-2xs">
        <button
          type="button"
          onClick={() => setInnerTab("submenu")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[3px] text-xs font-bold transition-all cursor-pointer ${
            innerTab === "submenu"
              ? "bg-[#3e4095] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <ListTree className="w-3.5 h-3.5" />
          <span>Thanh Menu Con ({subItems.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setInnerTab("orgchart")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[3px] text-xs font-bold transition-all cursor-pointer ${
            innerTab === "orgchart"
              ? "bg-[#3e4095] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          <span>Dữ Liệu Sơ Đồ Tổ Chức</span>
        </button>

        <button
          type="button"
          onClick={() => setInnerTab("model")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[3px] text-xs font-bold transition-all cursor-pointer ${
            innerTab === "model"
              ? "bg-[#3e4095] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Mô Hình Quản Trị Hệ Thống</span>
        </button>
      </div>

      {/* TAB 1: SUBMENU BAR & PAGE TABS */}
      {innerTab === "submenu" && (
        <div className="space-y-5">
          {/* Card 1: Header Dropdown Submenu */}
          <div className="bg-white rounded-[3px] border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3e4095]" />
                  <span>Các Thanh Menu Con Trong Mục &quot;GIỚI THIỆU&quot; (Header)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Thêm, đổi tên, sắp xếp thứ tự hoặc xóa các mục xổ xuống khi trỏ vào menu Giới thiệu trên website
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleResetSubmenu}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Mặc định</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddSubItem}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-blue-50 hover:bg-blue-100 text-[#3e4095] border border-blue-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm menu con</span>
                </button>
              </div>
            </div>

            {/* Parent Menu Settings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-[3px] bg-blue-50/50 border border-blue-100">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Tên mục menu cha trên Header
                </label>
                <input
                  type="text"
                  value={aboutName}
                  onChange={(e) => setAboutName(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:border-[#3e4095] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Đường dẫn chính (href)
                </label>
                <input
                  type="text"
                  value={aboutHref}
                  onChange={(e) => setAboutHref(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-mono text-slate-800 focus:border-[#3e4095] focus:outline-none"
                />
              </div>
            </div>

            {/* Submenu Items List */}
            <div className="space-y-2.5">
              {subItems.length === 0 ? (
                <div className="p-6 text-center border border-dashed border-slate-200 rounded-[3px] text-xs text-slate-500">
                  Chưa có thanh menu con nào. Bấm &quot;Thêm menu con&quot; để tạo mới.
                </div>
              ) : (
                subItems.map((sub, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-[3px] border border-slate-200 bg-slate-50/70 hover:bg-white transition-all space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className="w-6 h-6 rounded-[2px] bg-[#3e4095] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                        <input
                          type="text"
                          value={sub.name}
                          onChange={(e) => handleUpdateSubItem(idx, "name", e.target.value)}
                          placeholder="Tên thanh menu con"
                          className="px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-semibold text-slate-800 focus:border-[#3e4095] focus:outline-none"
                        />
                        <div className="flex items-center gap-1.5">
                          <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <input
                            type="text"
                            value={sub.href}
                            onChange={(e) => handleUpdateSubItem(idx, "href", e.target.value)}
                            placeholder="/duong-dan"
                            className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-mono text-slate-800 focus:border-[#3e4095] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleMoveSubItem(idx, -1)}
                          disabled={idx === 0}
                          title="Di chuyển lên"
                          className="p-1.5 rounded-[3px] bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-35 cursor-pointer"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSubItem(idx, 1)}
                          disabled={idx === subItems.length - 1}
                          title="Di chuyển xuống"
                          className="p-1.5 rounded-[3px] bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-35 cursor-pointer"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSubItem(idx)}
                          title="Xóa thanh menu con"
                          className="p-1.5 rounded-[3px] bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Quick Route Picker */}
                    <div className="flex flex-wrap items-center gap-1.5 pl-0 sm:pl-8">
                      <span className="text-[10px] text-slate-400">Chọn nhanh trang:</span>
                      {QUICK_ROUTES.map((route) => (
                        <button
                          key={route.href}
                          type="button"
                          onClick={() => handleUpdateSubItem(idx, "href", route.href)}
                          className={`text-[10px] px-2 py-0.5 rounded-[2px] border transition-colors cursor-pointer ${
                            sub.href === route.href
                              ? "bg-[#3e4095] text-white border-[#3e4095]"
                              : "bg-white text-slate-600 border-slate-200 hover:border-[#3e4095]/50"
                          }`}
                        >
                          {route.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Live Dropdown Preview */}
            <div className="mt-4 bg-slate-900 rounded-[3px] p-4 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                <span>Xem trước menu &quot;{aboutName}&quot; khi di chuột</span>
              </div>
              <div className="inline-block">
                <div className="text-xs font-bold uppercase tracking-wider text-white pb-1.5 border-b-2 border-[#3e4095] inline-flex items-center gap-1">
                  <span>{aboutName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-amber-300" />
                </div>
                <div className="mt-1.5 bg-white rounded-[3px] border border-slate-200 shadow-lg min-w-[230px] py-1">
                  {subItems.map((sub, i) => (
                    <div
                      key={i}
                      className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#3e4095] flex items-center justify-between gap-4"
                    >
                      <span>{sub.name || "(Chưa đặt tên)"}</span>
                      <span className="text-[10px] font-mono text-slate-400">{sub.href}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Tab Labels inside /so-do-to-chuc */}
          <div className="bg-white rounded-[3px] border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                <span>Các Thanh Tab Trong Trang &quot;/so-do-to-chuc&quot;</span>
              </h3>
              <p className="text-xs text-slate-500">
                Tùy chỉnh nhãn nút chuyển tab giữa Sơ đồ tổ chức và Mô hình quản trị hệ thống cùng tiêu đề trang
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tên nút Tab 1
                </label>
                <input
                  type="text"
                  value={subTabsConfig.orgChartTabLabel}
                  onChange={(e) =>
                    setSubTabsConfig({ ...subTabsConfig, orgChartTabLabel: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[3px] bg-white border border-slate-200 text-xs font-semibold focus:border-[#3e4095] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tên nút Tab 2
                </label>
                <input
                  type="text"
                  value={subTabsConfig.managementModelTabLabel}
                  onChange={(e) =>
                    setSubTabsConfig({
                      ...subTabsConfig,
                      managementModelTabLabel: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-[3px] bg-white border border-slate-200 text-xs font-semibold focus:border-[#3e4095] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tiêu đề lớn Tab 1 (H1)
                </label>
                <input
                  type="text"
                  value={subTabsConfig.orgChartHeading}
                  onChange={(e) =>
                    setSubTabsConfig({ ...subTabsConfig, orgChartHeading: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[3px] bg-white border border-slate-200 text-xs font-bold uppercase focus:border-[#3e4095] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tiêu đề lớn Tab 2 (H1)
                </label>
                <input
                  type="text"
                  value={subTabsConfig.managementModelHeading}
                  onChange={(e) =>
                    setSubTabsConfig({
                      ...subTabsConfig,
                      managementModelHeading: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-[3px] bg-white border border-slate-200 text-xs font-bold uppercase focus:border-[#3e4095] focus:outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nhãn phụ phía trên tiêu đề (Badge)
                </label>
                <input
                  type="text"
                  value={subTabsConfig.badgeText}
                  onChange={(e) =>
                    setSubTabsConfig({ ...subTabsConfig, badgeText: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[3px] bg-white border border-slate-200 text-xs focus:border-[#3e4095] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORG CHART DATA EDITOR */}
      {innerTab === "orgchart" && (
        <div className="space-y-5">
          <div className="bg-white rounded-[3px] border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Network className="w-4 h-4 text-[#3e4095]" />
                  <span>Chỉnh Sửa Nhân Sự &amp; Ban Chuyên Môn Sơ Đồ Tổ Chức</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Mọi thay đổi ở đây sẽ cập nhật trực tiếp vào biểu đồ code tại trang /so-do-to-chuc
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Khôi phục dữ liệu Sơ đồ tổ chức về mặc định ban đầu?")) {
                    setOrgData(DEFAULT_ORG_CHART);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Khôi phục gốc</span>
              </button>
            </div>

            {/* General Titles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tên bảng sơ đồ
                </label>
                <input
                  type="text"
                  value={orgData.title}
                  onChange={(e) => setOrgData({ ...orgData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-[3px] border border-slate-200 text-xs font-bold focus:border-[#3e4095] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Khối dưới cùng (Công ty thành viên)
                </label>
                <input
                  type="text"
                  value={orgData.memberUnitsTitle}
                  onChange={(e) => setOrgData({ ...orgData, memberUnitsTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-[3px] border border-slate-200 text-xs font-bold focus:border-[#3e4095] focus:outline-none"
                />
              </div>
            </div>

            {/* Leadership Top Tier */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div className="p-3.5 rounded-[3px] border border-rose-200 bg-rose-50/40 space-y-2">
                <div className="text-xs font-bold text-rose-700 uppercase">Chủ tịch HĐQT</div>
                <input
                  type="text"
                  value={orgData.chairman.title}
                  onChange={(e) =>
                    setOrgData({
                      ...orgData,
                      chairman: { ...orgData.chairman, title: e.target.value },
                    })
                  }
                  placeholder="Chức danh"
                  className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  value={orgData.chairman.name}
                  onChange={(e) =>
                    setOrgData({
                      ...orgData,
                      chairman: { ...orgData.chairman, name: e.target.value },
                    })
                  }
                  placeholder="Họ và tên"
                  className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold"
                />
              </div>

              <div className="p-3.5 rounded-[3px] border border-sky-200 bg-sky-50/40 space-y-2">
                <div className="text-xs font-bold text-sky-700 uppercase">Ban Tổng Giám đốc</div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={orgData.generalDirector.title}
                    onChange={(e) =>
                      setOrgData({
                        ...orgData,
                        generalDirector: { ...orgData.generalDirector, title: e.target.value },
                      })
                    }
                    className="px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs"
                  />
                  <input
                    type="text"
                    value={orgData.generalDirector.name}
                    onChange={(e) =>
                      setOrgData({
                        ...orgData,
                        generalDirector: { ...orgData.generalDirector, name: e.target.value },
                      })
                    }
                    className="px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={orgData.deputyGeneralDirectors.title}
                    onChange={(e) =>
                      setOrgData({
                        ...orgData,
                        deputyGeneralDirectors: {
                          ...orgData.deputyGeneralDirectors,
                          title: e.target.value,
                        },
                      })
                    }
                    className="px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs"
                  />
                  <input
                    type="text"
                    value={orgData.deputyGeneralDirectors.names}
                    onChange={(e) =>
                      setOrgData({
                        ...orgData,
                        deputyGeneralDirectors: {
                          ...orgData.deputyGeneralDirectors,
                          names: e.target.value,
                        },
                      })
                    }
                    className="px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Vice Chairmen, Board Office, Supervisory Board */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Phó Chủ tịch HĐQT */}
              <div className="p-3.5 rounded-[3px] border border-slate-200 bg-slate-50/70 space-y-2">
                <div className="text-xs font-bold text-slate-800 uppercase">
                  {orgData.viceChairmen.title}
                </div>
                {orgData.viceChairmen.members.map((m, i) => (
                  <div key={i} className="space-y-1 p-2 bg-white rounded-[3px] border border-slate-200">
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => {
                        const members = [...orgData.viceChairmen.members];
                        members[i] = { ...members[i], name: e.target.value };
                        setOrgData({
                          ...orgData,
                          viceChairmen: { ...orgData.viceChairmen, members },
                        });
                      }}
                      className="w-full px-2 py-1 text-xs font-bold border border-slate-200 rounded-[2px]"
                    />
                    <input
                      type="text"
                      value={m.role}
                      onChange={(e) => {
                        const members = [...orgData.viceChairmen.members];
                        members[i] = { ...members[i], role: e.target.value };
                        setOrgData({
                          ...orgData,
                          viceChairmen: { ...orgData.viceChairmen, members },
                        });
                      }}
                      className="w-full px-2 py-1 text-[11px] border border-slate-200 rounded-[2px]"
                    />
                  </div>
                ))}
              </div>

              {/* Văn phòng HĐQT */}
              <div className="p-3.5 rounded-[3px] border border-slate-200 bg-slate-50/70 space-y-2">
                <div className="text-xs font-bold text-slate-800 uppercase">
                  {orgData.boardOffice.title}
                </div>
                {orgData.boardOffice.members.map((m, i) => (
                  <div key={i} className="space-y-1 p-2 bg-white rounded-[3px] border border-slate-200">
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => {
                        const members = [...orgData.boardOffice.members];
                        members[i] = { ...members[i], name: e.target.value };
                        setOrgData({
                          ...orgData,
                          boardOffice: { ...orgData.boardOffice, members },
                        });
                      }}
                      className="w-full px-2 py-1 text-xs font-bold border border-slate-200 rounded-[2px]"
                    />
                    <input
                      type="text"
                      value={m.role}
                      onChange={(e) => {
                        const members = [...orgData.boardOffice.members];
                        members[i] = { ...members[i], role: e.target.value };
                        setOrgData({
                          ...orgData,
                          boardOffice: { ...orgData.boardOffice, members },
                        });
                      }}
                      className="w-full px-2 py-1 text-[11px] border border-slate-200 rounded-[2px]"
                    />
                  </div>
                ))}
              </div>

              {/* Ban kiểm soát nội bộ */}
              <div className="p-3.5 rounded-[3px] border border-slate-200 bg-slate-50/70 space-y-2">
                <div className="text-xs font-bold text-slate-800 uppercase">
                  {orgData.supervisoryBoard.title}
                </div>
                {orgData.supervisoryBoard.members.map((m, i) => (
                  <div key={i} className="space-y-1 p-2 bg-white rounded-[3px] border border-slate-200">
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => {
                        const members = [...orgData.supervisoryBoard.members];
                        members[i] = { ...members[i], name: e.target.value };
                        setOrgData({
                          ...orgData,
                          supervisoryBoard: { ...orgData.supervisoryBoard, members },
                        });
                      }}
                      className="w-full px-2 py-1 text-xs font-bold border border-slate-200 rounded-[2px]"
                    />
                    <input
                      type="text"
                      value={m.role}
                      onChange={(e) => {
                        const members = [...orgData.supervisoryBoard.members];
                        members[i] = { ...members[i], role: e.target.value };
                        setOrgData({
                          ...orgData,
                          supervisoryBoard: { ...orgData.supervisoryBoard, members },
                        });
                      }}
                      className="w-full px-2 py-1 text-[11px] border border-slate-200 rounded-[2px]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Functional Departments */}
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#3e4095]" />
                  <span>Các Ban Chức Năng ({orgData.departments.length})</span>
                </div>
                <button
                  type="button"
                  onClick={handleAddDepartment}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] bg-blue-50 text-[#3e4095] border border-blue-200 text-xs font-bold cursor-pointer hover:bg-blue-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Ban</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {orgData.departments.map((dept, dIdx) => (
                  <div
                    key={dept.id}
                    className="p-3.5 rounded-[3px] border border-amber-300 bg-amber-50/30 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={dept.name}
                        onChange={(e) => handleUpdateDepartmentName(dIdx, e.target.value)}
                        className="flex-1 px-2.5 py-1.5 rounded-[3px] bg-amber-200/70 border border-amber-300 text-xs font-extrabold uppercase text-slate-900 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddDeptMember(dIdx)}
                        title="Thêm nhân sự"
                        className="p-1.5 rounded-[3px] bg-white border border-slate-200 text-[#3e4095] hover:bg-blue-50 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDepartment(dIdx)}
                        disabled={orgData.departments.length <= 1}
                        title="Xóa Ban"
                        className="p-1.5 rounded-[3px] bg-white border border-slate-200 text-rose-600 hover:bg-rose-50 disabled:opacity-35 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {dept.members.map((member, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={member.name}
                            onChange={(e) =>
                              handleUpdateDeptMember(dIdx, mIdx, "name", e.target.value)
                            }
                            placeholder="Họ tên"
                            className="flex-1 px-2 py-1 rounded-[2px] bg-white border border-slate-200 text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={member.role}
                            onChange={(e) =>
                              handleUpdateDeptMember(dIdx, mIdx, "role", e.target.value)
                            }
                            placeholder="Chức vụ"
                            className="flex-1 px-2 py-1 rounded-[2px] bg-white border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleDeleteDeptMember(dIdx, mIdx)}
                            className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MANAGEMENT MODEL EDITOR */}
      {innerTab === "model" && (
        <div className="space-y-5">
          <div className="bg-white rounded-[3px] border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#3e4095]" />
                  <span>Chỉnh Sửa Mô Hình Quản Trị Hệ Thống</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Cập nhật thông tin Tập đoàn cấp trên và danh sách các công ty thành viên trực thuộc
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Khôi phục Mô hình quản trị hệ thống về mặc định?")) {
                    setModelData(DEFAULT_MANAGEMENT_MODEL);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Khôi phục gốc</span>
              </button>
            </div>

            {/* Parent Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3.5 rounded-[3px] bg-blue-50/40 border border-blue-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tên Tập đoàn cấp trên
                </label>
                <input
                  type="text"
                  value={modelData.parentGroup.name}
                  onChange={(e) =>
                    setModelData({
                      ...modelData,
                      parentGroup: { ...modelData.parentGroup, name: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lãnh đạo đứng đầu
                </label>
                <input
                  type="text"
                  value={modelData.parentGroup.leader}
                  onChange={(e) =>
                    setModelData({
                      ...modelData,
                      parentGroup: { ...modelData.parentGroup, leader: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs"
                />
              </div>
            </div>

            {/* Subsidiaries */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 uppercase">
                  Các Công Ty Thành Viên ({modelData.subsidiaries.length})
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setModelData((prev) => ({
                      ...prev,
                      subsidiaries: [
                        ...prev.subsidiaries,
                        {
                          id: "phu-minh",
                          logoLabel: "CÔNG TY MỚI",
                          name: "CÔNG TY THÀNH VIÊN MỚI",
                          leaders: [{ name: "Họ và tên", role: "Tổng Giám đốc" }],
                          businessField: "Thi công xây dựng công trình.",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] bg-blue-50 text-[#3e4095] border border-blue-200 text-xs font-bold cursor-pointer hover:bg-blue-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm công ty</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {modelData.subsidiaries.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 rounded-[3px] border border-slate-200 bg-slate-50/60 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#3e4095]">
                        Công ty thành viên #{sIdx + 1}
                      </span>
                      <button
                        type="button"
                        disabled={modelData.subsidiaries.length <= 1}
                        onClick={() =>
                          setModelData((prev) => ({
                            ...prev,
                            subsidiaries: prev.subsidiaries.filter((_, i) => i !== sIdx),
                          }))
                        }
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded disabled:opacity-35 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Biểu tượng Logo
                        </label>
                        <select
                          value={sub.id}
                          onChange={(e) => {
                            const list = [...modelData.subsidiaries];
                            list[sIdx] = {
                              ...list[sIdx],
                              id: e.target.value as SubsidiaryCompany["id"],
                            };
                            setModelData({ ...modelData, subsidiaries: list });
                          }}
                          className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs"
                        >
                          <option value="phu-minh">Logo Phú Minh</option>
                          <option value="thanh-phat">Logo Thành Phát</option>
                          <option value="trung-nam">Logo Trung Nam</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Chữ dưới Logo
                        </label>
                        <input
                          type="text"
                          value={sub.logoLabel}
                          onChange={(e) => {
                            const list = [...modelData.subsidiaries];
                            list[sIdx] = { ...list[sIdx], logoLabel: e.target.value };
                            setModelData({ ...modelData, subsidiaries: list });
                          }}
                          className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold uppercase"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Tên đầy đủ công ty
                        </label>
                        <input
                          type="text"
                          value={sub.name}
                          onChange={(e) => {
                            const list = [...modelData.subsidiaries];
                            list[sIdx] = { ...list[sIdx], name: e.target.value };
                            setModelData({ ...modelData, subsidiaries: list });
                          }}
                          className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs font-bold"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-600">
                          Ban Lãnh Đạo
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const list = [...modelData.subsidiaries];
                            list[sIdx] = {
                              ...list[sIdx],
                              leaders: [
                                ...list[sIdx].leaders,
                                { name: "Lãnh đạo mới", role: "Phó Tổng Giám đốc" },
                              ],
                            };
                            setModelData({ ...modelData, subsidiaries: list });
                          }}
                          className="text-[11px] font-bold text-[#3e4095] hover:underline cursor-pointer"
                        >
                          + Thêm lãnh đạo
                        </button>
                      </div>
                      {sub.leaders.map((leader, lIdx) => (
                        <div key={lIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={leader.name}
                            onChange={(e) => {
                              const list = [...modelData.subsidiaries];
                              const leaders = [...list[sIdx].leaders];
                              leaders[lIdx] = { ...leaders[lIdx], name: e.target.value };
                              list[sIdx] = { ...list[sIdx], leaders };
                              setModelData({ ...modelData, subsidiaries: list });
                            }}
                            placeholder="Họ và tên"
                            className="flex-1 px-2.5 py-1 rounded-[2px] bg-white border border-slate-200 text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={leader.role}
                            onChange={(e) => {
                              const list = [...modelData.subsidiaries];
                              const leaders = [...list[sIdx].leaders];
                              leaders[lIdx] = { ...leaders[lIdx], role: e.target.value };
                              list[sIdx] = { ...list[sIdx], leaders };
                              setModelData({ ...modelData, subsidiaries: list });
                            }}
                            placeholder="Chức danh"
                            className="flex-1 px-2.5 py-1 rounded-[2px] bg-white border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const list = [...modelData.subsidiaries];
                              list[sIdx] = {
                                ...list[sIdx],
                                leaders: list[sIdx].leaders.filter((_, i) => i !== lIdx),
                              };
                              setModelData({ ...modelData, subsidiaries: list });
                            }}
                            className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Lĩnh vực hoạt động
                      </label>
                      <input
                        type="text"
                        value={sub.businessField}
                        onChange={(e) => {
                          const list = [...modelData.subsidiaries];
                          list[sIdx] = { ...list[sIdx], businessField: e.target.value };
                          setModelData({ ...modelData, subsidiaries: list });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[3px] bg-white border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Save Button */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => handleSubmit()}
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[3px] bg-[#3e4095] hover:bg-[#2d2f70] text-white text-xs font-bold transition-all shadow-md cursor-pointer disabled:opacity-60"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{isSaving ? "Đang lưu cấu hình..." : "Lưu Cấu Hình Giới Thiệu"}</span>
        </button>
      </div>
    </div>
  );
}

