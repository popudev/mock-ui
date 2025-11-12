"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useRouter } from "next/navigation";

export default function FinancialAssetStructure() {
  const router = useRouter();

  const assetStructure = [
    {
      name: "Cổ phiếu",
      value: 38.5,
      amount: "₫2,850,000,000",
      color: "#3b82f6",
      slug: "co-phieu",
    },
    {
      name: "Trái Phiếu",
      value: 25.0,
      amount: "₫1,850,000,000",
      color: "#22c55e",
      slug: "trai-phieu",
    },
    {
      name: "Phái Sinh",
      value: 12.8,
      amount: "₫950,000,000",
      color: "#a855f7",
      slug: "phai-sinh",
    },
    {
      name: "Chứng chỉ quỹ ETP",
      value: 16.2,
      amount: "₫1,200,000,000",
      color: "#f97316",
      slug: "chung-chi-quy-etf",
    },
    {
      name: "Tài sản số",
      value: 6.1,
      amount: "₫450,000,000",
      color: "#eab308",
      slug: "tai-san-so",
    },
    {
      name: "Vàng",
      value: 1.4,
      amount: "₫100,000,000",
      color: "#f59e0b",
      slug: "vang",
    },
  ];

  const COLORS = assetStructure.map((asset) => asset.color);
  const totalValue = "₫7,400,000,000";

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Cơ cấu tài sản tài chính</div>
          <div className="text-xs text-slate-400">Phân bổ theo loại tài sản</div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 items-start mt-4">
        {/* Biểu đồ tròn */}
        <div className="w-[150px] h-[150px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assetStructure}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
              >
                {assetStructure.map((entry, index) => (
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
                formatter={(value: number) => `${value}%`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Danh sách chi tiết */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-[220px]">
          {assetStructure.map((asset, index) => (
            <div
              key={index}
              onClick={() => router.push(`/dashboard/tai-san-tai-chinh/${asset.slug}`)}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5 cursor-pointer hover:bg-gray-100 hover:border-gray-200 transition-colors"
            >
              <div className="flex items-center gap-2 flex-1">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }}></span>
                <span className="text-xs">{asset.name}</span>
              </div>
              <div className="text-right">
                <div className="font-semibold text-xs text-slate-900 whitespace-nowrap">{asset.value}%</div>
                <div className="text-[10px] text-slate-400">{asset.amount}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tổng giá trị */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <div className="text-[11px] text-slate-400">
            <strong>Tổng giá trị:</strong>
          </div>
          <div className="text-xs font-semibold">{totalValue}</div>
        </div>
      </div>
    </div>
  );
}
