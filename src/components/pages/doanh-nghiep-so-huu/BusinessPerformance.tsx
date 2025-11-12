export default function BusinessPerformance() {
  const performanceData = [
    { month: "T7", revenue: 950, profit: 180 },
    { month: "T8", revenue: 1020, profit: 195 },
    { month: "T9", revenue: 1100, profit: 210 },
    { month: "T10", revenue: 1050, profit: 200 },
    { month: "T11", revenue: 1150, profit: 225 },
  ];

  const maxValue = Math.max(...performanceData.map((d) => Math.max(d.revenue, d.profit))) * 1.1;

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Hiệu suất kinh doanh</div>
          <div className="text-xs text-slate-400">Doanh thu và lợi nhuận 5 tháng gần đây</div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-48 mt-4">
        {performanceData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-1">
            <div className="flex flex-col items-center gap-1 w-full">
              <div
                className="w-full bg-blue-100 rounded-t"
                style={{ height: `${(data.revenue / maxValue) * 100}%`, minHeight: "4px" }}
              />
              <div
                className="w-full bg-green-500 rounded-t"
                style={{ height: `${(data.profit / maxValue) * 100}%`, minHeight: "4px" }}
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">{data.month}</div>
            <div className="text-[10px] font-medium text-slate-600">{data.revenue}M</div>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 rounded" />
          <span className="text-[11px] text-slate-400">Doanh thu</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-[11px] text-slate-400">Lợi nhuận</span>
        </div>
      </div>
    </div>
  );
}
