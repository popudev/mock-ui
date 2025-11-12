export default function AssetPerformance() {
  const performanceData = [
    { month: "T7", value: 5.5, return: 0 },
    { month: "T8", value: 5.7, return: 3.6 },
    { month: "T9", value: 5.9, return: 7.3 },
    { month: "T10", value: 6.0, return: 9.1 },
    { month: "T11", value: 6.2, return: 12.7 },
  ];

  const maxValue = Math.max(...performanceData.map((d) => d.value)) * 1.1;
  const maxReturn = Math.max(...performanceData.map((d) => d.return));

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Hiệu suất đầu tư</div>
          <div className="text-xs text-slate-400">Giá trị danh mục và lợi nhuận 5 tháng gần đây</div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-48 mt-4">
        {performanceData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-1">
            <div className="flex flex-col items-center gap-1 w-full">
              <div
                className="w-full bg-blue-100 rounded-t"
                style={{ height: `${(data.value / maxValue) * 100}%`, minHeight: "4px" }}
              />
              <div
                className="w-full bg-green-500 rounded-t"
                style={{ height: `${(data.return / maxReturn) * 100}%`, minHeight: "4px" }}
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">{data.month}</div>
            <div className="text-[10px] font-medium text-slate-600">{data.value}Tỷ</div>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 rounded" />
          <span className="text-[11px] text-slate-400">Giá trị</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-[11px] text-slate-400">Lợi nhuận (%)</span>
        </div>
      </div>
    </div>
  );
}
