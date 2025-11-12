export default function DebtTimeline() {
  const timeline = [
    {
      date: "25/11/2025",
      type: "payable",
      title: "Thẻ tín dụng VPBank",
      amount: "₫18,000,000",
      priority: "high",
    },
    {
      date: "01/12/2025",
      type: "payable",
      title: "Vay mua nhà - ACB",
      amount: "₫12,500,000",
      priority: "medium",
    },
    {
      date: "05/12/2025",
      type: "receivable",
      title: "Ứng trước hợp đồng - Công ty ABC",
      amount: "₫200,000,000",
      priority: "medium",
    },
    {
      date: "01/01/2026",
      type: "payable",
      title: "Vay SXKD - VCB",
      amount: "₫5,200,000",
      priority: "medium",
    },
    {
      date: "15/01/2026",
      type: "receivable",
      title: "Cho vay ngắn hạn - Công ty XYZ",
      amount: "₫1,500,000",
      priority: "low",
    },
  ];

  const getTypeColor = (type: string) => {
    return type === "payable" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600";
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-300";
      case "medium":
        return "border-orange-300";
      case "low":
        return "border-blue-300";
      default:
        return "border-gray-300";
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Lịch trả nợ</div>
          <div className="text-xs text-slate-400">Các khoản đến hạn trong 3 tháng tới</div>
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-3">
        {timeline.map((item, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 p-2 rounded-lg border-l-4 ${getPriorityColor(
              item.priority
            )} bg-gray-50/50`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium">{item.date}</span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] ${getTypeColor(item.type)}`}>
                  {item.type === "payable" ? "Phải trả" : "Phải thu"}
                </span>
              </div>
              <div className="text-xs text-slate-600">{item.title}</div>
            </div>
            <div
              className={`text-xs font-semibold ${
                item.type === "payable" ? "text-red-600" : "text-green-600"
              }`}
            >
              {item.type === "payable" ? "-" : "+"}
              {item.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
