"use client";

import { usePathname } from "next/navigation";

const assetTypeNames: Record<string, string> = {
  "co-phieu": "Cổ phiếu",
  "trai-phieu": "Trái Phiếu",
  "phai-sinh": "Phái Sinh",
  "chung-chi-quy-etf": "Chứng chỉ quỹ ETP",
  "tai-san-so": "Tài sản số",
  vang: "Vàng",
};

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard quản lý gia sản",
    subtitle: "Tổng quan tài sản, đầu tư và rủi ro",
  },
  "/dashboard/tong-quan-tai-chinh": {
    title: "Tổng quan tài chính",
    subtitle: "Thu nhập, chi tiêu, dòng tiền và công nợ",
  },
  "/dashboard/thu-nhap-chi-tieu": {
    title: "Thu nhập & Chi tiêu",
    subtitle: "Theo dõi thu nhập và chi tiêu hàng tháng",
  },
  "/dashboard/ngan-sach": {
    title: "Ngân sách",
    subtitle: "Quản lý và theo dõi ngân sách theo hạng mục",
  },
  "/dashboard/cong-no": {
    title: "Công nợ",
    subtitle: "Quản lý nợ phải trả và nợ phải thu",
  },
  "/dashboard/doanh-nghiep-so-huu": {
    title: "Doanh nghiệp sở hữu",
    subtitle: "Quản lý các doanh nghiệp đang sở hữu",
  },
  "/dashboard/gop-von": {
    title: "Góp vốn & Cổ phần",
    subtitle: "Theo dõi các khoản đầu tư góp vốn và cổ phần",
  },
  "/dashboard/tai-san-tai-chinh": {
    title: "Tài sản tài chính",
    subtitle: "Quản lý cổ phiếu, trái phiếu và quỹ đầu tư",
  },
  "/dashboard/bat-dong-san": {
    title: "Bất động sản",
    subtitle: "Quản lý các tài sản bất động sản",
  },
  "/dashboard/nguon-du-lieu": {
    title: "Nguồn dữ liệu",
    subtitle: "Quản lý và cấu hình các nguồn dữ liệu",
  },
};

export default function Topbar() {
  const pathname = usePathname();

  // Xử lý route động cho trang chi tiết tài sản
  let pageInfo = pageTitles[pathname];

  if (!pageInfo && pathname.startsWith("/dashboard/tai-san-tai-chinh/")) {
    const assetType = pathname.split("/").pop() || "";
    const assetName = assetTypeNames[assetType] || "Tài sản";
    pageInfo = {
      title: assetName,
      subtitle: `Chi tiết ${assetName.toLowerCase()}`,
    };
  }

  pageInfo = pageInfo || pageTitles["/dashboard"];

  return (
    <div className="h-[60px] border-b border-gray-100 flex items-center justify-between px-5 bg-white sticky top-0 z-10">
      <div className="flex flex-col">
        <div className="text-sm font-semibold">{pageInfo.title}</div>
        <div className="text-xs text-gray-500">{pageInfo.subtitle}</div>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex flex-col items-end">
          <span className="text-xs font-medium">Nguyễn Văn An</span>
          <span className="text-[10px] text-gray-400 font-mono">0x742d35...5f0bEb</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500"></div>
      </div>
    </div>
  );
}
