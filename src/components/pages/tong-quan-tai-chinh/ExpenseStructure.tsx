export default function ExpenseStructure() {
  const expenses = [
    { label: "Sinh hoạt", percent: "30%", color: "bg-blue-500" },
    { label: "Giáo dục", percent: "18%", color: "bg-green-500" },
    { label: "Trả nợ / lãi vay", percent: "15%", color: "bg-orange-500" },
    { label: "Đầu tư định kỳ", percent: "12%", color: "bg-indigo-500" },
    { label: "Khác", percent: "25%", color: "bg-slate-400" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Cơ cấu chi tiêu</div>
          <div className="text-xs text-slate-400">Nhóm chi lớn trong tháng</div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* Pie Chart */}
        <div className="w-[140px] h-[140px] relative shrink-0">
          <div
            className="w-full h-full rounded-full shadow-lg"
            style={{
              background: `conic-gradient(
                #3b82f6 0 30%,
                #22c55e 30% 48%,
                #f97316 48% 63%,
                #6366f1 63% 75%,
                #94a3b8 75% 100%
              )`,
            }}
          ></div>
          <div className="absolute inset-6 bg-white rounded-full flex flex-col items-center justify-center gap-0.5 text-center">
            <span className="text-[11px] text-slate-400">Chi tiêu</span>
            <strong className="text-sm text-slate-900">100%</strong>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-[180px]">
          {expenses.map((expense, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${expense.color}`}></span>
              <span className="flex-1 text-xs">{expense.label}</span>
              <span className="font-semibold text-xs text-slate-900 whitespace-nowrap">
                {expense.percent}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
