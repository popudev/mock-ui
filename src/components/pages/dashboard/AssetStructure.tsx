"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function AssetStructure() {
  const assets = [
    { name: "Cổ phiếu", value: 20, color: "#3b82f6" },
    { name: "Trái phiếu", value: 15, color: "#0ea5e9" },
    { name: "Phái sinh", value: 8, color: "#a855f7" },
    { name: "Chứng chỉ quỹ / ETF", value: 12, color: "#f97316" },
    { name: "Tài sản số", value: 10, color: "#22c55e" },
    { name: "Vàng", value: 10, color: "#facc15" },
    { name: "Tài chính cá nhân", value: 15, color: "#6366f1" },
    { name: "Danh mục kinh doanh", value: 10, color: "#94a3b8" },
  ];

  const COLORS = assets.map((asset) => asset.color);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Cấu trúc phân bổ tài sản</div>
          <div className="text-xs text-slate-400">Các loại tài sản có trong hệ thống</div>
        </div>
        <div className="text-xs text-blue-500 cursor-pointer">Xem chi tiết</div>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* Pie Chart */}
        <div className="w-[150px] h-[150px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assets}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
              >
                {assets.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px",
                  fontSize: "11px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-[220px]">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }}></span>
              <span className="flex-1 text-xs">{asset.name}</span>
              <span className="font-semibold text-xs text-slate-900 whitespace-nowrap">{asset.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
