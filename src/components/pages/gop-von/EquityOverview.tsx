export default function EquityOverview() {
  const stats = [
    {
      label: "Tổng giá trị góp vốn",
      value: "₫3.8 Tỷ",
      meta: "5 khoản đầu tư",
    },
    {
      label: "Giá trị hiện tại",
      value: "₫4.5 Tỷ",
      meta: "+18.4% so với vốn gốc",
    },
    {
      label: "Lợi nhuận chưa thực hiện",
      value: "+₫700 Triệu",
      meta: "Tăng giá trị cổ phần",
    },
    {
      label: "Cổ tức năm nay",
      value: "₫280 Triệu",
      meta: "Tỷ suất: 7.4%",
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
