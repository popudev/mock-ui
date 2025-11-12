export default function FinancialAssetsOverview() {
  const stats = [
    {
      label: "Tổng giá trị danh mục",
      value: "₫6.2 Tỷ",
      meta: "Cổ phiếu, trái phiếu, quỹ",
    },
    {
      label: "Lợi nhuận năm nay",
      value: "+₫850 Triệu",
      meta: "+15.7% YTD",
    },
    {
      label: "Lợi nhuận chưa thực hiện",
      value: "+₫420 Triệu",
      meta: "Tăng giá trị",
    },
    {
      label: "Thu nhập cổ tức",
      value: "₫180 Triệu",
      meta: "Tỷ suất: 2.9%",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col gap-1 shadow-sm"
        >
          <div className="text-[11px] uppercase tracking-wider text-slate-400">{stat.label}</div>
          <div className={`text-lg font-semibold ${stat.value.startsWith("+") ? "text-green-600" : ""}`}>
            {stat.value}
          </div>
          <div className="text-[11px] text-slate-400">{stat.meta}</div>
        </div>
      ))}
    </div>
  );
}
