export default function AssetStructure() {
  const assets = [
    { label: "Cổ phiếu", percent: "20%", color: "bg-blue-500" },
    { label: "Trái phiếu", percent: "15%", color: "bg-sky-500" },
    { label: "Phái sinh", percent: "8%", color: "bg-purple-500" },
    { label: "Chứng chỉ quỹ / ETF", percent: "12%", color: "bg-orange-500" },
    { label: "Tài sản số", percent: "10%", color: "bg-green-500" },
    { label: "Vàng", percent: "10%", color: "bg-yellow-400" },
    { label: "Tài chính cá nhân", percent: "15%", color: "bg-indigo-500" },
    { label: "Danh mục kinh doanh", percent: "10%", color: "bg-slate-400" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Cấu trúc phân bổ tài sản</div>
          <div className="text-xs text-slate-400">Các loại tài sản có trong hệ thống</div>
        </div>
        <div className="text-xs text-blue-500 cursor-pointer">Xem chi tiết</div>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* Pie Chart */}
        <div className="w-[150px] h-[150px] relative shrink-0">
          <div
            className="w-full h-full rounded-full shadow-lg"
            style={{
              background: `conic-gradient(
                #3b82f6 0 20%,
                #0ea5e9 20% 35%,
                #a855f7 35% 43%,
                #f97316 43% 55%,
                #22c55e 55% 65%,
                #facc15 65% 75%,
                #6366f1 75% 90%,
                #94a3b8 90% 100%
              )`,
            }}
          ></div>
          <div className="absolute inset-7 bg-white rounded-full flex flex-col items-center justify-center gap-0.5 text-center p-1">
            <span className="text-[11px] text-slate-400">Tổng</span>
            <strong className="text-sm text-slate-900">100%</strong>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-[220px]">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${asset.color}`}></span>
              <span className="flex-1 text-xs">{asset.label}</span>
              <span className="font-semibold text-xs text-slate-900 whitespace-nowrap">{asset.percent}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
