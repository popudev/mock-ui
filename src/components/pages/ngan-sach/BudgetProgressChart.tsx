"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function BudgetProgressChart() {
  const monthlyData = [
    { month: "T7", budget: 50, spent: 48 },
    { month: "T8", budget: 52, spent: 51 },
    { month: "T9", budget: 53, spent: 49 },
    { month: "T10", budget: 54, spent: 52 },
    { month: "T11", budget: 55, spent: 50.7 },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Tiến độ ngân sách</div>
          <div className="text-xs text-slate-400">Xu hướng 5 tháng gần đây</div>
        </div>
      </div>
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                fontSize: "11px",
              }}
            />
            <Bar dataKey="budget" fill="#dbeafe" radius={[4, 4, 0, 0]} />
            <Bar dataKey="spent" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 rounded" />
          <span className="text-[11px] text-slate-400">Ngân sách</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span className="text-[11px] text-slate-400">Đã chi</span>
        </div>
      </div>
    </div>
  );
}
