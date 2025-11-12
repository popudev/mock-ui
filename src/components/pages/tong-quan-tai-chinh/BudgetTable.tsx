export default function BudgetTable() {
  const budgetItems = [
    {
      category: "Sinh hoạt",
      budget: "₫25,000,000",
      spent: "₫21,000,000",
      percent: "84%",
      status: "green",
    },
    {
      category: "Giáo dục",
      budget: "₫10,000,000",
      spent: "₫8,500,000",
      percent: "85%",
      status: "green",
    },
    {
      category: "Đầu tư định kỳ",
      budget: "₫15,000,000",
      spent: "₫15,000,000",
      percent: "100%",
      status: "yellow",
    },
    {
      category: "Giải trí",
      budget: "₫5,000,000",
      spent: "₫6,200,000",
      percent: "124%",
      status: "red",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Ngân sách tháng</div>
          <div className="text-xs text-slate-400">So sánh ngân sách và thực chi</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Hạng mục</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Ngân sách</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Đã chi</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">%</th>
          </tr>
        </thead>
        <tbody>
          {budgetItems.map((item, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{item.category}</td>
              <td className="p-1.5 border-b border-gray-100">{item.budget}</td>
              <td className="p-1.5 border-b border-gray-100">{item.spent}</td>
              <td className="p-1.5 border-b border-gray-100">
                <span
                  className={`inline-block px-1.5 py-0.5 rounded-full text-[11px] text-white ${
                    item.status === "green"
                      ? "bg-green-500"
                      : item.status === "yellow"
                      ? "bg-orange-500"
                      : "bg-red-500"
                  }`}
                >
                  {item.percent}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
