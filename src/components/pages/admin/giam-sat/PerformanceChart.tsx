"use client";

export default function PerformanceChart() {
  // Mock data for chart
  const data = [
    { time: "00:00", value: 45 },
    { time: "04:00", value: 52 },
    { time: "08:00", value: 48 },
    { time: "12:00", value: 65 },
    { time: "16:00", value: 58 },
    { time: "20:00", value: 42 },
  ];

  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Hiệu suất hệ thống</h2>
          <p className="text-xs text-slate-400 mt-0.5">Theo dõi 24 giờ qua</p>
        </div>
      </div>

      <div className="h-[200px] flex items-end justify-between gap-2">
        {data.map((point, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex items-end justify-center" style={{ height: "160px" }}>
              <div
                className="w-full bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                style={{ height: `${(point.value / maxValue) * 100}%` }}
              ></div>
            </div>
            <div className="text-[10px] text-slate-500">{point.time}</div>
            <div className="text-[10px] font-medium text-slate-700">{point.value}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
