"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function CashflowChart() {
  const data = [
    { period: "T6", income: 85, expense: 0 },
    { period: "T7", income: 0, expense: 95 },
    { period: "T8", income: 92, expense: 0 },
    { period: "T9", income: 0, expense: 105 },
    { period: "T10", income: 88, expense: 0 },
    { period: "T11", income: 0, expense: 98 },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Dòng tiền tháng</div>
          <div className="text-xs text-slate-400">Thu nhập - Chi tiêu (6 kỳ gần nhất)</div>
        </div>
        <div className="text-xs text-blue-500 cursor-pointer">Xem chi tiết</div>
      </div>
      <div className="h-[170px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#64748b" }} />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                fontSize: "11px",
              }}
            />
            <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-1.5 items-center text-[11px] text-slate-400">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
        <span>Thu nhập</span>
        <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block ml-3"></span>
        <span>Chi tiêu</span>
      </div>
    </div>
  );
}
