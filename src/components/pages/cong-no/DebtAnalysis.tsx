export default function DebtAnalysis() {
  const analysis = [
    {
      label: "Tỷ lệ nợ/Tài sản",
      value: "18.2%",
      status: "good",
      description: "Dưới ngưỡng an toàn 30%",
    },
    {
      label: "Khả năng trả nợ",
      value: "Tốt",
      status: "good",
      description: "Dòng tiền đủ để trả nợ",
    },
    {
      label: "Rủi ro nợ",
      value: "Thấp",
      status: "good",
      description: "Đa dạng hóa nguồn nợ",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-600";
      case "warning":
        return "bg-orange-100 text-orange-600";
      case "danger":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Phân tích công nợ</div>
          <div className="text-xs text-slate-400">Đánh giá tình hình nợ</div>
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-3">
        {analysis.map((item, index) => (
          <div key={index} className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">{item.label}</span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${getStatusColor(item.status)}`}>
                {item.value}
              </span>
            </div>
            <div className="text-[11px] text-slate-500">{item.description}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="text-[11px] text-slate-400">
          <strong>Gợi ý:</strong> Ưu tiên trả các khoản nợ lãi suất cao trước để giảm chi phí tài chính.
        </div>
      </div>
    </div>
  );
}
