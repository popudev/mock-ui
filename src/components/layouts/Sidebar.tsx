"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutDashboard,
  FileText,
  TrendingDown,
  Calculator,
  Receipt,
  Building2,
  Factory,
  Handshake,
  TrendingUp,
  Building,
  BarChart3,
  Wallet,
  Database,
  type LucideIcon,
} from "lucide-react";

interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface MenuGroup {
  title: string;
  icon: LucideIcon;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    title: "Tổng quan",
    icon: Home,
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Tài chính cá nhân",
    icon: TrendingUp,
    items: [
      {
        label: "Tổng quan tài chính",
        path: "/dashboard/tong-quan-tai-chinh",
        icon: FileText,
      },
      {
        label: "Thu nhập & Chi tiêu",
        path: "/dashboard/thu-nhap-chi-tieu",
        icon: TrendingDown,
      },
      {
        label: "Ngân sách",
        path: "/dashboard/ngan-sach",
        icon: Calculator,
      },
      {
        label: "Công nợ",
        path: "/dashboard/cong-no",
        icon: Receipt,
      },
    ],
  },
  {
    title: "Danh mục kinh doanh",
    icon: Building2,
    items: [
      {
        label: "Doanh nghiệp sở hữu",
        path: "/dashboard/doanh-nghiep-so-huu",
        icon: Factory,
      },
      {
        label: "Góp vốn & cổ phần",
        path: "/dashboard/gop-von",
        icon: Handshake,
      },
    ],
  },
  {
    title: "Danh mục đầu tư",
    icon: BarChart3,
    items: [
      {
        label: "Tài sản tài chính",
        path: "/dashboard/tai-san-tai-chinh",
        icon: TrendingUp,
      },
      {
        label: "Bất động sản",
        path: "/dashboard/bat-dong-san",
        icon: Building,
      },
    ],
  },
  {
    title: "Cài đặt",
    icon: Database,
    items: [
      {
        label: "Nguồn dữ liệu",
        path: "/dashboard/nguon-du-lieu",
        icon: Database,
      },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <aside className="hidden lg:flex w-[250px] bg-white border-r border-gray-100 p-5 flex-col gap-4">
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-3 mb-2 group">
        <div className="flex flex-col">
          <div className="font-bold text-base tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
            Quản Lý Gia Sản
          </div>
          <div className="text-[10px] text-slate-400 font-medium tracking-wide">Wealth Manager</div>
        </div>
      </Link>

      {menuGroups.map((group, groupIndex) => {
        const GroupIcon = group.icon;
        return (
          <div key={groupIndex} className="mt-1.5">
            <div className="text-[11px] uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
              <GroupIcon className="w-3 h-3 opacity-60" />
              {group.title}
            </div>
            <ul className="flex flex-col gap-1 list-none">
              {group.items.map((item) => {
                const ItemIcon = item.icon;
                const active = isActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md cursor-pointer transition-colors text-sm ${
                        active ? "bg-blue-50 text-slate-900" : "text-slate-900 hover:bg-blue-50"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          active ? "bg-blue-50" : "bg-blue-50"
                        }`}
                      >
                        <ItemIcon className={`w-3.5 h-3.5 ${active ? "text-blue-500" : "text-blue-500"}`} />
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </aside>
  );
}
