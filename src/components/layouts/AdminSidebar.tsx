"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Database, Activity, Shield, type LucideIcon } from "lucide-react";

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
    title: "Quản trị",
    icon: Shield,
    items: [
      {
        label: "Dashboard",
        path: "/admin",
        icon: LayoutDashboard,
      },
      {
        label: "Người dùng",
        path: "/admin/nguoi-dung",
        icon: Users,
      },
      {
        label: "Nguồn dữ liệu",
        path: "/admin/nguon-du-lieu",
        icon: Database,
      },
      {
        label: "Giám sát hệ thống",
        path: "/admin/giam-sat",
        icon: Activity,
      },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/admin") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <aside className="hidden lg:flex w-[250px] bg-white border-r border-gray-100 p-5 flex-col gap-4">
      {/* Logo */}
      <Link href="/admin" className="flex items-center gap-3 mb-2 group">
        <div className="flex flex-col">
          <div className="font-bold text-base tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
            Admin Panel
          </div>
          <div className="text-[10px] text-slate-400 font-medium tracking-wide">Quản trị hệ thống</div>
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
