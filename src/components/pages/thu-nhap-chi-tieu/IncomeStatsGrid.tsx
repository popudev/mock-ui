export default function IncomeStatsGrid() {
  const stats = [
    {
      label: "Thu nhập tháng này",
      value: "₫120 Triệu",
      meta: "+12% so với tháng trước",
    },
    {
      label: "Thu nhập cố định",
      value: "₫80 Triệu",
      meta: "Lương + phụ cấp",
    },
    {
      label: "Thu nhập biến động",
      value: "₫40 Triệu",
      meta: "Kinh doanh, đầu tư, cho thuê",
    },
    {
      label: "Tổng thu nhập YTD",
      value: "₫1.12 Tỷ",
      meta: "01/2025 – 11/2025",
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
          <div className="text-lg font-semibold">{stat.value}</div>
          <div className="text-[11px] text-slate-400">{stat.meta}</div>
        </div>
      ))}
    </div>
  );
}

