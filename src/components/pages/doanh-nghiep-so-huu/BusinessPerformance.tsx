"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function BusinessPerformance() {
  const performanceData = [
    { month: "T7", revenue: 950, profit: 180 },
    { month: "T8", revenue: 1020, profit: 195 },
    { month: "T9", revenue: 1100, profit: 210 },
    { month: "T10", revenue: 1050, profit: 200 },
    { month: "T11", revenue: 1150, profit: 225 },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Hiệu suất kinh doanh</div>
          <div className="text-xs text-slate-400">Doanh thu và lợi nhuận 5 tháng gần đây</div>
        </div>
      </div>
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={performanceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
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
            <Bar dataKey="revenue" fill="#dbeafe" radius={[4, 4, 0, 0]} />
            <Bar dataKey="profit" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 rounded" />
          <span className="text-[11px] text-slate-400">Doanh thu</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-[11px] text-slate-400">Lợi nhuận</span>
        </div>
      </div>
    </div>
  );
}
