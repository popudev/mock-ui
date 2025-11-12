import { Lightbulb, Bot } from "lucide-react";

export default function AIRecommendations() {
  const recommendations = [
    {
      action: "Điều chỉnh",
      item: "Ngân sách các danh mục vượt",
      reason: "Một số danh mục đã vượt quá ngân sách, cần điều chỉnh để đảm bảo cân bằng",
      priority: "Cao",
      priorityColor: "bg-red-100 text-red-600",
      risk: "Thấp",
      expectedReturn: "Tiết kiệm 15-20%",
    },
    {
      action: "Tăng ngân sách",
      item: "Tiết kiệm và đầu tư",
      reason: "Tăng tỷ trọng ngân sách cho tiết kiệm và đầu tư lên ít nhất 20%",
      priority: "Cao",
      priorityColor: "bg-red-100 text-red-600",
      risk: "Thấp",
      expectedReturn: "Tăng trưởng tài sản",
    },
    {
      action: "Giảm ngân sách",
      item: "Chi tiêu không cần thiết",
      reason: "Giảm ngân sách các khoản chi không cần thiết để tăng khả năng tiết kiệm",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Thấp",
      expectedReturn: "Tiết kiệm 10-15%",
    },
    {
      action: "Tối ưu hóa",
      item: "Phân bổ ngân sách",
      reason: "Điều chỉnh phân bổ ngân sách để phù hợp với mục tiêu tài chính",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Thấp",
      expectedReturn: "Hiệu quả tài chính",
    },
  ];

  const getActionColor = (action: string) => {
    if (action.includes("Tăng")) return "text-green-600";
    if (action.includes("Giảm")) return "text-red-600";
    return "text-blue-600";
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            <span>Khuyến nghị ngân sách AI</span>
          </div>
          <div className="text-xs text-slate-400">Đề xuất tối ưu hóa ngân sách</div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 mt-3">
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className="flex flex-col gap-1.5 p-2.5 bg-gray-50 border border-gray-100 rounded-lg"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-semibold ${getActionColor(rec.action)}`}>
                    {rec.action}
                  </span>
                  <span className="text-xs font-semibold">{rec.item}</span>
                </div>
                <div className="text-[11px] text-slate-600 leading-relaxed">{rec.reason}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap mt-1">
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${rec.priorityColor}`}>
                Ưu tiên: {rec.priority}
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                Rủi ro: {rec.risk}
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-green-100 text-green-600">
                Lợi ích: {rec.expectedReturn}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[10px] text-slate-400 flex items-center gap-1">
          <Bot className="w-3 h-3" />
          <span>Khuyến nghị được tạo bởi AI dựa trên phân tích ngân sách</span>
        </div>
      </div>
    </div>
  );
}
