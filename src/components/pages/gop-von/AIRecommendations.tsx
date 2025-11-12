import { Lightbulb, Bot } from "lucide-react";

export default function AIRecommendations() {
  const recommendations = [
    {
      action: "Đa dạng hóa",
      item: "Danh mục đầu tư",
      reason: "Đa dạng hóa danh mục đầu tư để giảm rủi ro tập trung và tăng cơ hội sinh lời",
      priority: "Cao",
      priorityColor: "bg-red-100 text-red-600",
      risk: "Thấp",
      expectedReturn: "Giảm rủi ro",
    },
    {
      action: "Tăng đầu tư",
      item: "Dự án triển vọng",
      reason: "Tăng đầu tư vào các dự án có triển vọng cao và hiệu suất tốt",
      priority: "Cao",
      priorityColor: "bg-red-100 text-red-600",
      risk: "Trung bình",
      expectedReturn: "+15-25%",
    },
    {
      action: "Giảm tỷ trọng",
      item: "Dự án rủi ro cao",
      reason: "Giảm tỷ trọng đầu tư vào các dự án có rủi ro cao để bảo vệ vốn",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Thấp",
      expectedReturn: "An toàn vốn",
    },
    {
      action: "Theo dõi",
      item: "Hiệu suất đầu tư",
      reason: "Theo dõi sát sao hiệu suất các khoản đầu tư hiện tại để điều chỉnh kịp thời",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Thấp",
      expectedReturn: "Tối ưu hóa",
    },
  ];

  const getActionColor = (action: string) => {
    if (action.includes("Tăng") || action.includes("Đa dạng")) return "text-green-600";
    if (action.includes("Giảm")) return "text-red-600";
    return "text-blue-600";
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            <span>Khuyến nghị góp vốn AI</span>
          </div>
          <div className="text-xs text-slate-400">Đề xuất đầu tư góp vốn</div>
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
          <span>Khuyến nghị được tạo bởi AI dựa trên phân tích danh mục góp vốn</span>
        </div>
      </div>
    </div>
  );
}
