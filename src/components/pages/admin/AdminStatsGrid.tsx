"use client";

import { Users, UserCheck, Clock, Database } from "lucide-react";

export default function AdminStatsGrid() {
  const stats = [
    {
      label: "Tổng người dùng",
      value: "1,245",
      change: "+12%",
      icon: Users,
      color: "text-blue-500",
    },
    {
      label: "Chờ phê duyệt",
      value: "23",
      change: "5 mới",
      icon: Clock,
      color: "text-yellow-500",
    },
    {
      label: "Đã xác thực",
      value: "1,189",
      change: "+8%",
      icon: UserCheck,
      color: "text-green-500",
    },
    {
      label: "Nguồn dữ liệu",
      value: "8",
      change: "6 đang hoạt động",
      icon: Database,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col gap-2 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">{stat.label}</div>
              <Icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="text-2xl font-semibold">{stat.value}</div>
            <div className="text-[11px] text-slate-400">{stat.change}</div>
          </div>
        );
      })}
    </div>
  );
}
