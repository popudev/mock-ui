export default function RealEstateValue() {
  const valueData = [
    { month: "T7", value: 14.5 },
    { month: "T8", value: 14.8 },
    { month: "T9", value: 15.2 },
    { month: "T10", value: 15.5 },
    { month: "T11", value: 15.8 },
  ];

  const maxValue = Math.max(...valueData.map((d) => d.value)) * 1.1;

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Định giá bất động sản</div>
          <div className="text-xs text-slate-400">Xu hướng giá trị 5 tháng gần đây</div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-48 mt-4">
        {valueData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full bg-blue-500 rounded-t"
              style={{ height: `${(data.value / maxValue) * 100}%`, minHeight: "4px" }}
            />
            <div className="text-[10px] text-slate-400 mt-1">{data.month}</div>
            <div className="text-[10px] font-medium text-slate-600">{data.value}Tỷ</div>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[11px] text-slate-400">
          Giá trị được ước tính dựa trên thị trường hiện tại và đánh giá chuyên nghiệp.
        </div>
      </div>
    </div>
  );
}
