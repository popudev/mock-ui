"use client";

import { Database, CheckCircle2, XCircle, Power } from "lucide-react";

export default function DataSourceStats() {
  const stats = [
    {
      label: "Tổng nguồn",
      value: "8",
      icon: Database,
      color: "text-blue-500",
    },
    {
      label: "Đang hoạt động",
      value: "6",
      icon: Power,
      color: "text-green-500",
    },
    {
      label: "Đã kích hoạt",
      value: "6",
      icon: CheckCircle2,
      color: "text-green-500",
    },
    {
      label: "Đã tắt",
      value: "2",
      icon: XCircle,
      color: "text-red-500",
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
