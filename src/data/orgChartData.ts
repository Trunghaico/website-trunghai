export interface OrgMember {
  name: string;
  role: string;
}

export interface OrgDepartment {
  id: string;
  name: string;
  members: OrgMember[];
}

export interface OrgChartData {
  companyName: string;
  sectionBadge: string;
  title: string;
  chairman: {
    title: string;
    name: string;
  };
  viceChairmen: {
    title: string;
    members: OrgMember[];
  };
  boardOffice: {
    title: string;
    members: OrgMember[];
  };
  supervisoryBoard: {
    title: string;
    members: OrgMember[];
  };
  generalDirector: {
    title: string;
    name: string;
  };
  deputyGeneralDirectors: {
    title: string;
    names: string;
  };
  departments: OrgDepartment[];
  memberUnitsTitle: string;
}

export const orgChartData: OrgChartData = {
  companyName: "CÔNG TY CỔ PHẦN XÂY DỰNG VÀ ĐẦU TƯ TRUNG HẢI",
  sectionBadge: "THÔNG TIN CHUNG",
  title: "SƠ ĐỒ TỔ CHỨC",
  chairman: {
    title: "CHỦ TỊCH HĐQT TRUNG HẢI GROUP",
    name: "Văn Phú Thành",
  },
  viceChairmen: {
    title: "PHÓ CHỦ TỊCH HĐQT",
    members: [
      {
        name: "Lê Việt Anh",
        role: "Phụ trách tài chính kiêm TGĐ Thành Phát",
      },
      {
        name: "Trần Minh Tuấn",
        role: "Phụ trách thi công cầu, đường kiêm Giám đốc BĐH DA Ngọc Hồi",
      },
    ],
  },
  boardOffice: {
    title: "VĂN PHÒNG HĐQT",
    members: [
      {
        name: "Đào Phước Minh Thông",
        role: "Chánh Văn phòng",
      },
    ],
  },
  supervisoryBoard: {
    title: "BAN KIỂM SOÁT NỘI BỘ",
    members: [
      {
        name: "Nguyễn Tấn Minh",
        role: "Trưởng ban",
      },
    ],
  },
  generalDirector: {
    title: "TỔNG GIÁM ĐỐC",
    name: "Nguyễn Anh Minh",
  },
  deputyGeneralDirectors: {
    title: "PHÓ TỔNG GIÁM ĐỐC THI CÔNG",
    names: "Lê Hồng Thạch - Trương Công Đạt",
  },
  departments: [
    {
      id: "ke-hoach-tong-hop",
      name: "BAN KẾ HOẠCH TỔNG HỢP",
      members: [
        { name: "Nguyễn Văn Đạo", role: "Trưởng ban" },
        { name: "Dương Thái Thịnh", role: "Phó ban" },
      ],
    },
    {
      id: "quan-ly-thiet-bi",
      name: "BAN QUẢN LÝ THIẾT BỊ",
      members: [
        { name: "Đào Phước Minh Thông", role: "Trưởng ban" },
        { name: "Trần Nguyên Hải", role: "Phó ban" },
      ],
    },
    {
      id: "dieu-hanh-du-an",
      name: "BAN ĐIỀU HÀNH DỰ ÁN",
      members: [
        { name: "Lê Hồng Thạch", role: "Giám đốc BĐH Núi Vung" },
        { name: "Trương Công Đạt", role: "Giám đốc BĐH CTVP, KHBMT" },
        { name: "Nguyễn Vũ Anh", role: "Giám đốc BĐH TLMT" },
      ],
    },
    {
      id: "to-chuc-hanh-chinh",
      name: "BAN TỔ CHỨC HÀNH CHÍNH",
      members: [{ name: "Hoàng Văn Chung", role: "Trưởng ban" }],
    },
    {
      id: "tai-chinh-ke-toan",
      name: "BAN TÀI CHÍNH - KẾ TOÁN",
      members: [
        { name: "Phan Thành Trung", role: "Kế toán trưởng" },
        { name: "Nguyễn Thị Quỳnh Hương", role: "Phó ban" },
        { name: "Vũ Thị Thanh Hoa", role: "Phó ban" },
      ],
    },
    {
      id: "phap-che",
      name: "BAN PHÁP CHẾ",
      members: [
        { name: "Hoàng Văn Chung", role: "Trưởng ban" },
        { name: "Nguyễn Hữu Tiên", role: "Phó ban" },
      ],
    },
  ],
  memberUnitsTitle: "CÁC CÔNG TY THÀNH VIÊN/ĐƠN VỊ TRỰC THUỘC",
};

export interface SubsidiaryCompany {
  id: "phu-minh" | "thanh-phat" | "trung-nam";
  logoLabel: string;
  name: string;
  leaders: { name: string; role: string }[];
  businessField: string;
}

export interface ManagementModelData {
  parentGroup: {
    name: string;
    leader: string;
  };
  subsidiaries: SubsidiaryCompany[];
}

export const managementModelData: ManagementModelData = {
  parentGroup: {
    name: "TRUNG HẢI GROUP",
    leader: "Văn Phú Thành - Chủ tịch Hội đồng quản trị",
  },
  subsidiaries: [
    {
      id: "phu-minh",
      logoLabel: "PHU MINH",
      name: "CÔNG TY CỔ PHẦN XÂY DỰNG GIAO THÔNG PHÚ MINH",
      leaders: [
        { name: "Nguyễn Anh Minh", role: "Chủ tịch HĐQT Phú Minh" },
        { name: "Lê Hồng Thạch", role: "Giám đốc" },
      ],
      businessField: "Thi công xây dựng công trình giao thông đường bộ.",
    },
    {
      id: "thanh-phat",
      logoLabel: "THANH PHAT",
      name: "CÔNG TY CỔ PHẦN XÂY DỰNG CẦU ĐƯỜNG THÀNH PHÁT",
      leaders: [
        { name: "Lê Việt Anh", role: "Tổng Giám đốc" },
        { name: "Ngô Hữu Khoa", role: "Phó Tổng Giám đốc" },
      ],
      businessField: "Thi công xây dựng công trình giao thông đường bộ.",
    },
    {
      id: "trung-nam",
      logoLabel: "TRUNG NAM",
      name: "CÔNG TY TNHH ĐẦU TƯ VÀ KINH DOANH TRUNG NAM",
      leaders: [
        { name: "Nguyễn Thị Tuyết Nhung", role: "Tổng Giám đốc" },
        { name: "Lê Trần Bội Uyên", role: "Phó Tổng Giám đốc" },
      ],
      businessField: "Thương mại, Dịch vụ",
    },
  ],
};

