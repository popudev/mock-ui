export default function AssetAllocation() {
  const allocation = [
    {
      type: "Cổ phiếu",
      value: "₫2,850,000,000",
      percentage: 46.0,
    },
    {
      type: "Trái phiếu",
      value: "₫1,850,000,000",
      percentage: 29.8,
    },
    {
      type: "Quỹ ETF",
      value: "₫1,380,000,000",
      percentage: 22.3,
    },
    {
      type: "Quỹ mở",
      value: "₫120,000,000",
      percentage: 1.9,
    },
  ];

  const colors = ["bg-blue-500", "bg-green-500", "bg-orange-500", "bg-purple-500"];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Phân bổ tài sản</div>
          <div className="text-xs text-slate-400">Tỷ trọng theo loại tài sản</div>
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-4">
        {allocation.map((item, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${colors[index]}`} />
                <span className="text-xs font-medium">{item.type}</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold">{item.value}</span>
                <span className="text-[11px] text-slate-400 ml-2">{item.percentage}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${colors[index]}`} style={{ width: `${item.percentage}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="text-[11px] text-slate-400">
          <strong>Tổng giá trị:</strong> ₫6,200,000,000
        </div>
      </div>
    </div>
  );
}
