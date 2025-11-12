"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function RealEstateValue() {
  const valueData = [
    { month: "T7", value: 14.5 },
    { month: "T8", value: 14.8 },
    { month: "T9", value: 15.2 },
    { month: "T10", value: 15.5 },
    { month: "T11", value: 15.8 },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Định giá bất động sản</div>
          <div className="text-xs text-slate-400">Xu hướng giá trị 5 tháng gần đây</div>
        </div>
      </div>
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={valueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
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
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[11px] text-slate-400">
          Giá trị được ước tính dựa trên thị trường hiện tại và đánh giá chuyên nghiệp.
        </div>
      </div>
    </div>
  );
}
