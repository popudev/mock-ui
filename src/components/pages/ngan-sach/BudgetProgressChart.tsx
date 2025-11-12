export default function BudgetProgressChart() {
  const monthlyData = [
    { month: "T7", budget: 50, spent: 48 },
    { month: "T8", budget: 52, spent: 51 },
    { month: "T9", budget: 53, spent: 49 },
    { month: "T10", budget: 54, spent: 52 },
    { month: "T11", budget: 55, spent: 50.7 },
  ];

  const maxValue = Math.max(...monthlyData.map((d) => Math.max(d.budget, d.spent))) * 1.1;

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Tiến độ ngân sách</div>
          <div className="text-xs text-slate-400">Xu hướng 5 tháng gần đây</div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-48 mt-4">
        {monthlyData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-1">
            <div className="flex flex-col items-center gap-1 w-full">
              <div
                className="w-full bg-blue-100 rounded-t"
                style={{ height: `${(data.budget / maxValue) * 100}%`, minHeight: "4px" }}
              />
              <div
                className="w-full bg-blue-500 rounded-t"
                style={{ height: `${(data.spent / maxValue) * 100}%`, minHeight: "4px" }}
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">{data.month}</div>
            <div className="text-[10px] font-medium text-slate-600">{data.spent.toFixed(1)}M</div>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 rounded" />
          <span className="text-[11px] text-slate-400">Ngân sách</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span className="text-[11px] text-slate-400">Đã chi</span>
        </div>
      </div>
    </div>
  );
}
