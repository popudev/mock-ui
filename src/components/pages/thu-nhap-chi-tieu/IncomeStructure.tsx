export default function IncomeStructure() {
  const sources = [
    { label: "Lương & phụ cấp", percent: "50%", color: "bg-blue-500" },
    { label: "Kinh doanh", percent: "18%", color: "bg-orange-500" },
    { label: "Thu nhập từ đầu tư", percent: "15%", color: "bg-indigo-500" },
    { label: "Cho thuê tài sản", percent: "10%", color: "bg-green-500" },
    { label: "Khác", percent: "7%", color: "bg-slate-400" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Cơ cấu nguồn thu</div>
          <div className="text-xs text-slate-400">Nhóm theo bản chất dòng tiền</div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        <div className="w-[150px] h-[150px] relative shrink-0">
          <div
            className="w-full h-full rounded-full shadow-lg"
            style={{
              background: `conic-gradient(
                #3b82f6 0 50%,
                #f97316 50% 68%,
                #6366f1 68% 83%,
                #22c55e 83% 93%,
                #94a3b8 93% 100%
              )`,
            }}
          ></div>
          <div className="absolute inset-7 bg-white rounded-full flex flex-col items-center justify-center gap-0.5 text-center">
            <span className="text-[11px] text-slate-400">Tổng</span>
            <strong className="text-sm text-slate-900">100%</strong>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-1.5 min-w-[200px]">
          {sources.map((source, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${source.color}`}></span>
              <span className="flex-1 text-xs">{source.label}</span>
              <span className="font-semibold text-xs text-slate-900 whitespace-nowrap">{source.percent}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

