export default function StatsGrid() {
  const stats = [
    {
      label: "Tổng tài sản",
      value: "₫12.5 Tỷ",
      meta: "+5.2% so với tháng trước",
    },
    {
      label: "Tổng nợ",
      value: "₫2.3 Tỷ",
      meta: "Tỷ lệ nợ / TS: 18%",
    },
    {
      label: "Lợi nhuận đầu tư",
      value: "+₫540 Triệu",
      meta: "YTD: +12.4%",
    },
    {
      label: "Điểm an toàn",
      value: "82/100",
      meta: "Rủi ro: Trung bình",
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
