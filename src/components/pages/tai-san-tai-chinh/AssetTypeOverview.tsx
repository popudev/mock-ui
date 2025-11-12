"use client";

import { useRouter } from "next/navigation";

const assetTypeInfo: Record<
  string,
  {
    name: string;
    color: string;
    icon: string;
  }
> = {
  "co-phieu": {
    name: "Cổ phiếu",
    color: "#3b82f6",
    icon: "📈",
  },
  "trai-phieu": {
    name: "Trái Phiếu",
    color: "#22c55e",
    icon: "📊",
  },
  "phai-sinh": {
    name: "Phái Sinh",
    color: "#a855f7",
    icon: "⚡",
  },
  "chung-chi-quy-etf": {
    name: "Chứng chỉ quỹ ETP",
    color: "#f97316",
    icon: "💼",
  },
  "tai-san-so": {
    name: "Tài sản số",
    color: "#eab308",
    icon: "🪙",
  },
  vang: {
    name: "Vàng",
    color: "#f59e0b",
    icon: "🥇",
  },
};

const getAssetTypeData = (assetType: string) => {
  const defaultData = {
    totalValue: "₫0",
    totalReturn: "+0%",
    totalReturnAmount: "₫0",
    count: 0,
    avgReturn: "+0%",
  };

  const dataMap: Record<string, typeof defaultData> = {
    "co-phieu": {
      totalValue: "₫2,850,000,000",
      totalReturn: "+14.0%",
      totalReturnAmount: "+₫350,000,000",
      count: 8,
      avgReturn: "+12.5%",
    },
    "trai-phieu": {
      totalValue: "₫1,850,000,000",
      totalReturn: "+2.8%",
      totalReturnAmount: "+₫50,000,000",
      count: 5,
      avgReturn: "+2.8%",
    },
    "phai-sinh": {
      totalValue: "₫950,000,000",
      totalReturn: "+8.5%",
      totalReturnAmount: "+₫80,000,000",
      count: 3,
      avgReturn: "+8.5%",
    },
    "chung-chi-quy-etf": {
      totalValue: "₫1,200,000,000",
      totalReturn: "+15.0%",
      totalReturnAmount: "+₫180,000,000",
      count: 4,
      avgReturn: "+15.0%",
    },
    "tai-san-so": {
      totalValue: "₫450,000,000",
      totalReturn: "+25.0%",
      totalReturnAmount: "+₫112,500,000",
      count: 6,
      avgReturn: "+25.0%",
    },
    vang: {
      totalValue: "₫100,000,000",
      totalReturn: "+5.2%",
      totalReturnAmount: "+₫5,200,000",
      count: 2,
      avgReturn: "+5.2%",
    },
  };

  return dataMap[assetType] || defaultData;
};

export default function AssetTypeOverview({ assetType }: { assetType: string }) {
  const router = useRouter();
  const info = assetTypeInfo[assetType] || { name: "Tài sản", color: "#64748b", icon: "📦" };
  const data = getAssetTypeData(assetType);

  return (
    <div className="flex flex-col gap-4">
      {/* Header với nút quay lại */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ← Quay lại
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">{info.icon}</span>
          <div>
            <div className="text-sm font-semibold">{info.name}</div>
            <div className="text-xs text-slate-400">Chi tiết tài sản tài chính</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
        <div className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="text-[11px] uppercase tracking-wider text-slate-400">Tổng giá trị</div>
          <div className="text-lg font-semibold">{data.totalValue}</div>
          <div className="text-[11px] text-slate-400">{data.count} tài sản</div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="text-[11px] uppercase tracking-wider text-slate-400">Lợi nhuận tổng</div>
          <div className="text-lg font-semibold text-green-600">{data.totalReturn}</div>
          <div className="text-[11px] text-slate-400">{data.totalReturnAmount}</div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="text-[11px] uppercase tracking-wider text-slate-400">Lợi nhuận trung bình</div>
          <div className="text-lg font-semibold text-green-600">{data.avgReturn}</div>
          <div className="text-[11px] text-slate-400">Theo danh mục</div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="text-[11px] uppercase tracking-wider text-slate-400">Số lượng tài sản</div>
          <div className="text-lg font-semibold">{data.count}</div>
          <div className="text-[11px] text-slate-400">Đang nắm giữ</div>
        </div>
      </div>
    </div>
  );
}
