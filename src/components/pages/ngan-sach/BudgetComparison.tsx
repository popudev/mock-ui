export default function BudgetComparison() {
  const comparisonData = [
    {
      category: "Sinh hoạt",
      thisMonth: 21,
      lastMonth: 22.5,
      change: -6.7,
    },
    {
      category: "Giáo dục",
      thisMonth: 8.5,
      lastMonth: 9.2,
      change: -7.6,
    },
    {
      category: "Đầu tư định kỳ",
      thisMonth: 15,
      lastMonth: 15,
      change: 0,
    },
    {
      category: "Giải trí",
      thisMonth: 6.2,
      lastMonth: 4.8,
      change: +29.2,
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">So sánh với tháng trước</div>
          <div className="text-xs text-slate-400">Thay đổi chi tiêu theo hạng mục</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Hạng mục</th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Tháng này
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Tháng trước
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">Thay đổi</th>
          </tr>
        </thead>
        <tbody>
          {comparisonData.map((item, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{item.category}</td>
              <td className="p-1.5 border-b border-gray-100 text-right">₫{item.thisMonth}M</td>
              <td className="p-1.5 border-b border-gray-100 text-right">₫{item.lastMonth}M</td>
              <td className="p-1.5 border-b border-gray-100 text-right">
                <span
                  className={`inline-block px-1.5 py-0.5 rounded-full text-[11px] ${
                    item.change > 0
                      ? "bg-red-100 text-red-600"
                      : item.change < 0
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {item.change > 0 ? "+" : ""}
                  {item.change.toFixed(1)}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
