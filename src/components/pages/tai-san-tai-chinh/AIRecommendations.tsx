import { Lightbulb, Bot } from "lucide-react";

export default function AIRecommendations() {
  const recommendations = [
    {
      action: "Tăng tỷ trọng",
      asset: "Chứng chỉ quỹ ETP",
      reason: "Hiệu suất tốt (+15%), rủi ro thấp, phù hợp với mục tiêu dài hạn",
      priority: "Cao",
      priorityColor: "bg-red-100 text-red-600",
      risk: "Thấp",
      expectedReturn: "+12-15%",
    },
    {
      action: "Giữ nguyên",
      asset: "Cổ phiếu VN30",
      reason: "Đang có xu hướng tích cực, nên duy trì tỷ trọng hiện tại",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Trung bình",
      expectedReturn: "+10-14%",
    },
    {
      action: "Giảm tỷ trọng",
      asset: "Phái Sinh",
      reason: "Biến động cao, khuyến nghị giảm từ 12.8% xuống 8-10%",
      priority: "Cao",
      priorityColor: "bg-red-100 text-red-600",
      risk: "Cao",
      expectedReturn: "+8-12%",
    },
    {
      action: "Tăng tỷ trọng",
      asset: "Vàng",
      reason: "Tỷ trọng quá thấp (1.4%), nên tăng lên 3-5% để phòng ngừa rủi ro",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Thấp",
      expectedReturn: "+5-8%",
    },
    {
      action: "Xem xét mua",
      asset: "Trái phiếu doanh nghiệp AAA",
      reason: "Bổ sung vào danh mục để tăng thu nhập cố định, lãi suất hấp dẫn",
      priority: "Trung bình",
      priorityColor: "bg-yellow-100 text-yellow-600",
      risk: "Thấp",
      expectedReturn: "+6-8%",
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
            <span>Khuyến nghị đầu tư AI</span>
          </div>
          <div className="text-xs text-slate-400">Đề xuất tối ưu hóa danh mục</div>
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
                  <span className="text-xs font-semibold">{rec.asset}</span>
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
                Dự kiến: {rec.expectedReturn}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[10px] text-slate-400 flex items-center gap-1">
          <Bot className="w-3 h-3" />
          <span>Khuyến nghị được tạo bởi AI dựa trên phân tích dữ liệu và xu hướng thị trường</span>
        </div>
      </div>
    </div>
  );
}
