"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function IncomeStructure() {
  const sources = [
    { name: "Lương & phụ cấp", value: 50, color: "#3b82f6" },
    { name: "Kinh doanh", value: 18, color: "#f97316" },
    { name: "Thu nhập từ đầu tư", value: 15, color: "#6366f1" },
    { name: "Cho thuê tài sản", value: 10, color: "#22c55e" },
    { name: "Khác", value: 7, color: "#94a3b8" },
  ];

  const COLORS = sources.map((source) => source.color);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Cơ cấu nguồn thu</div>
          <div className="text-xs text-slate-400">Nhóm theo bản chất dòng tiền</div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        <div className="w-[150px] h-[150px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sources}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
              >
                {sources.map((entry, index) => (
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
        <div className="flex-1 flex flex-col gap-1.5 min-w-[200px]">
          {sources.map((source, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: source.color }}></span>
              <span className="flex-1 text-xs">{source.name}</span>
              <span className="font-semibold text-xs text-slate-900 whitespace-nowrap">{source.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
