"use client";

import { Database, Link2, CheckCircle2, AlertCircle } from "lucide-react";

export default function DataSourceOverview() {
  const stats = [
    {
      label: "Tổng nguồn dữ liệu",
      value: "8",
      icon: Database,
      color: "text-blue-500",
    },
    {
      label: "Đã kết nối",
      value: "3",
      icon: CheckCircle2,
      color: "text-green-500",
    },
    {
      label: "Đang chờ",
      value: "2",
      icon: AlertCircle,
      color: "text-yellow-500",
    },
    {
      label: "Tổng dữ liệu đồng bộ",
      value: "1,245",
      icon: Link2,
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
          </div>
        );
      })}
    </div>
  );
}
