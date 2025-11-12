"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AssetPerformance() {
  const performanceData = [
    { month: "T7", value: 5.5, return: 0 },
    { month: "T8", value: 5.7, return: 3.6 },
    { month: "T9", value: 5.9, return: 7.3 },
    { month: "T10", value: 6.0, return: 9.1 },
    { month: "T11", value: 6.2, return: 12.7 },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Hiệu suất đầu tư</div>
          <div className="text-xs text-slate-400">Giá trị danh mục và lợi nhuận 5 tháng gần đây</div>
        </div>
      </div>
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={performanceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} />
            <YAxis yAxisId="left" tick={{ fontSize: 10, fill: "#64748b" }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                fontSize: "11px",
              }}
            />
            <Bar yAxisId="left" dataKey="value" fill="#dbeafe" radius={[4, 4, 0, 0]} />
            <Bar yAxisId="right" dataKey="return" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 rounded" />
          <span className="text-[11px] text-slate-400">Giá trị</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-[11px] text-slate-400">Lợi nhuận (%)</span>
        </div>
      </div>
    </div>
  );
}
