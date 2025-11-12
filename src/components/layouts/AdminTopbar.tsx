"use client";

import { usePathname } from "next/navigation";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/admin": {
    title: "Dashboard Admin",
    subtitle: "Tổng quan hệ thống và thống kê",
  },
  "/admin/nguoi-dung": {
    title: "Quản lý người dùng",
    subtitle: "Phê duyệt hồ sơ và quản lý người dùng",
  },
  "/admin/nguon-du-lieu": {
    title: "Quản lý nguồn dữ liệu",
    subtitle: "Kích hoạt và quản lý các nguồn dữ liệu",
  },
  "/admin/giam-sat": {
    title: "Giám sát hệ thống",
    subtitle: "Theo dõi hoạt động và hiệu suất hệ thống",
  },
};

export default function AdminTopbar() {
  const pathname = usePathname();
  const pageInfo = pageTitles[pathname] || pageTitles["/admin"];

  return (
    <div className="h-[60px] border-b border-gray-100 flex items-center justify-between px-5 bg-white sticky top-0 z-10">
      <div className="flex flex-col">
        <div className="text-sm font-semibold">{pageInfo.title}</div>
        <div className="text-xs text-gray-500">{pageInfo.subtitle}</div>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex flex-col items-end">
          <span className="text-xs font-medium">Admin</span>
          <span className="text-[10px] text-gray-400 font-mono">Quản trị viên</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-red-500 to-orange-500"></div>
      </div>
    </div>
  );
}
