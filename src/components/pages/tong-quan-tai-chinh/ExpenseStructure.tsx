"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function ExpenseStructure() {
  const expenses = [
    { name: "Sinh hoạt", value: 30, color: "#3b82f6" },
    { name: "Giáo dục", value: 18, color: "#22c55e" },
    { name: "Trả nợ / lãi vay", value: 15, color: "#f97316" },
    { name: "Đầu tư định kỳ", value: 12, color: "#6366f1" },
    { name: "Khác", value: 25, color: "#94a3b8" },
  ];

  const COLORS = expenses.map((expense) => expense.color);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Cơ cấu chi tiêu</div>
          <div className="text-xs text-slate-400">Nhóm chi lớn trong tháng</div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* Pie Chart */}
        <div className="w-[140px] h-[140px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={expenses}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
              >
                {expenses.map((entry, index) => (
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
        <div className="flex-1 flex flex-col gap-1.5 min-w-[180px]">
          {expenses.map((expense, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: expense.color }}></span>
              <span className="flex-1 text-xs">{expense.name}</span>
              <span className="font-semibold text-xs text-slate-900 whitespace-nowrap">{expense.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
