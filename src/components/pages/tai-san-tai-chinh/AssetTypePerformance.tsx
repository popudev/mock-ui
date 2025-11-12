"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const getPerformanceData = (assetType: string) => {
  const defaultData = [
    { month: "T7", value: 0, return: 0 },
    { month: "T8", value: 0, return: 0 },
    { month: "T9", value: 0, return: 0 },
    { month: "T10", value: 0, return: 0 },
    { month: "T11", value: 0, return: 0 },
  ];

  const dataMap: Record<string, typeof defaultData> = {
    "co-phieu": [
      { month: "T7", value: 2.2, return: 0 },
      { month: "T8", value: 2.4, return: 9.1 },
      { month: "T9", value: 2.5, return: 13.6 },
      { month: "T10", value: 2.7, return: 22.7 },
      { month: "T11", value: 2.85, return: 29.5 },
    ],
    "trai-phieu": [
      { month: "T7", value: 1.75, return: 0 },
      { month: "T8", value: 1.78, return: 1.7 },
      { month: "T9", value: 1.8, return: 2.9 },
      { month: "T10", value: 1.82, return: 4.0 },
      { month: "T11", value: 1.85, return: 5.7 },
    ],
    "phai-sinh": [
      { month: "T7", value: 0.88, return: 0 },
      { month: "T8", value: 0.91, return: 3.4 },
      { month: "T9", value: 0.92, return: 4.5 },
      { month: "T10", value: 0.93, return: 5.7 },
      { month: "T11", value: 0.95, return: 8.0 },
    ],
    "chung-chi-quy-etf": [
      { month: "T7", value: 1.05, return: 0 },
      { month: "T8", value: 1.12, return: 6.7 },
      { month: "T9", value: 1.18, return: 12.4 },
      { month: "T10", value: 1.25, return: 19.0 },
      { month: "T11", value: 1.38, return: 31.4 },
    ],
    "tai-san-so": [
      { month: "T7", value: 0.36, return: 0 },
      { month: "T8", value: 0.38, return: 5.6 },
      { month: "T9", value: 0.4, return: 11.1 },
      { month: "T10", value: 0.42, return: 16.7 },
      { month: "T11", value: 0.45, return: 25.0 },
    ],
    vang: [
      { month: "T7", value: 0.095, return: 0 },
      { month: "T8", value: 0.097, return: 2.1 },
      { month: "T9", value: 0.098, return: 3.2 },
      { month: "T10", value: 0.099, return: 4.2 },
      { month: "T11", value: 0.1, return: 5.3 },
    ],
  };

  return dataMap[assetType] || defaultData;
};

export default function AssetTypePerformance({ assetType }: { assetType: string }) {
  const performanceData = getPerformanceData(assetType);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Hiệu suất đầu tư</div>
          <div className="text-xs text-slate-400">Giá trị và lợi nhuận 5 tháng gần đây</div>
        </div>
      </div>
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={performanceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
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
              formatter={(value: number, name: string) => {
                if (name === "value") return `${value.toFixed(2)} Tỷ`;
                if (name === "return") return `${value.toFixed(1)}%`;
                return value;
              }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 3 }}
              name="Giá trị"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="return"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 3 }}
              name="Lợi nhuận"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span className="text-[11px] text-slate-400">Giá trị (Tỷ)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-[11px] text-slate-400">Lợi nhuận (%)</span>
        </div>
      </div>
    </div>
  );
}
