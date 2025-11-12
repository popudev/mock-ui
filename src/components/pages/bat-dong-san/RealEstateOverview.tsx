export default function RealEstateOverview() {
  const stats = [
    {
      label: "Tổng giá trị BĐS",
      value: "₫15.8 Tỷ",
      meta: "4 bất động sản",
    },
    {
      label: "Giá trị đã đầu tư",
      value: "₫12.5 Tỷ",
      meta: "Vốn gốc",
    },
    {
      label: "Lợi nhuận chưa thực hiện",
      value: "+₫3.3 Tỷ",
      meta: "+26.4% tăng giá",
    },
    {
      label: "Thu nhập cho thuê/năm",
      value: "₫850 Triệu",
      meta: "Tỷ suất: 6.8%",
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
