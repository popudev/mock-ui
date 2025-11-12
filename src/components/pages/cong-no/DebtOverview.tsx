export default function DebtOverview() {
  const stats = [
    {
      label: "Tổng nợ phải trả",
      value: "₫1,468,000,000",
      meta: "3 khoản nợ",
    },
    {
      label: "Tổng nợ phải thu",
      value: "₫850,000,000",
      meta: "5 khoản nợ",
    },
    {
      label: "Nợ ròng",
      value: "-₫618,000,000",
      meta: "Nợ trả > Nợ thu",
    },
    {
      label: "Tỷ lệ nợ/Tài sản",
      value: "18.2%",
      meta: "Mức an toàn",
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
          <div className={`text-lg font-semibold ${stat.value.startsWith("-") ? "text-red-500" : ""}`}>
            {stat.value}
          </div>
          <div className="text-[11px] text-slate-400">{stat.meta}</div>
        </div>
      ))}
    </div>
  );
}
