export default function BusinessOverview() {
  const stats = [
    {
      label: "Tổng giá trị doanh nghiệp",
      value: "₫8.5 Tỷ",
      meta: "3 doanh nghiệp",
    },
    {
      label: "Tổng doanh thu năm",
      value: "₫12.2 Tỷ",
      meta: "+15% so với năm trước",
    },
    {
      label: "Lợi nhuận ròng",
      value: "₫2.1 Tỷ",
      meta: "Tỷ suất: 17.2%",
    },
    {
      label: "Số nhân viên",
      value: "145",
      meta: "Tăng 12 người",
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
