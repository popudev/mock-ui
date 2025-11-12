export default function ExpenseStatsGrid() {
  const stats = [
    {
      label: "Chi tiêu tháng này",
      value: "₫74 Triệu",
      meta: "Đã dùng 68% ngân sách",
    },
    {
      label: "Ngân sách tháng",
      value: "₫110 Triệu",
      meta: "Còn lại: ₫36 Triệu",
    },
    {
      label: "Chi tiêu cố định",
      value: "₫35 Triệu",
      meta: "Nhà, học phí, bảo hiểm...",
    },
    {
      label: "Chi tiêu biến động",
      value: "₫39 Triệu",
      meta: "Ăn uống, đi lại, giải trí",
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

