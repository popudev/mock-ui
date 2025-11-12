export default function BudgetOverview() {
  const stats = [
    {
      label: "Tổng ngân sách tháng",
      value: "₫55,000,000",
      meta: "Tháng 11/2025",
    },
    {
      label: "Đã chi tiêu",
      value: "₫50,700,000",
      meta: "92% ngân sách",
    },
    {
      label: "Còn lại",
      value: "₫4,300,000",
      meta: "8% ngân sách",
    },
    {
      label: "Hạng mục vượt ngân sách",
      value: "1",
      meta: "Giải trí (+24%)",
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
