import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể danh mục",
      content:
        "Danh mục của bạn đang có hiệu suất tốt với tỷ suất sinh lời 15.7% YTD. Cơ cấu phân bổ hợp lý giữa các loại tài sản, đặc biệt là tỷ trọng cổ phiếu và trái phiếu cân đối.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích đa dạng hóa",
      content:
        "Danh mục đã được đa dạng hóa tốt với 6 loại tài sản khác nhau. Tuy nhiên, tỷ trọng tài sản số và vàng còn thấp, có thể cân nhắc tăng thêm để giảm rủi ro.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá hiệu suất theo loại",
      content:
        "Cổ phiếu và Chứng chỉ quỹ ETP đang có hiệu suất vượt trội (+14-15%). Trái phiếu ổn định với lợi nhuận dự kiến. Phái sinh cần theo dõi sát sao do tính biến động cao.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích xu hướng thị trường",
      content:
        "Thị trường đang trong giai đoạn tích cực với thanh khoản tốt. Các chỉ số kỹ thuật cho thấy xu hướng tăng trong ngắn hạn. Nên duy trì tỷ trọng hiện tại và tận dụng các cơ hội điều chỉnh.",
      score: "Tích cực",
      scoreColor: "text-green-600",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-500" />
            <span>Phân tích đánh giá AI</span>
          </div>
          <div className="text-xs text-slate-400">Đánh giá toàn diện danh mục đầu tư</div>
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-3">
        {analyses.map((analysis, index) => (
          <div
            key={index}
            className="flex flex-col gap-1.5 p-2.5 bg-gray-50 border border-gray-100 rounded-lg"
          >
            <div className="flex justify-between items-start">
              <div className="text-xs font-semibold flex-1">{analysis.title}</div>
              <span
                className={`text-[10px] font-medium px-2 py-0.5 rounded-full bg-white ${analysis.scoreColor}`}
              >
                {analysis.score}
              </span>
            </div>
            <div className="text-[11px] text-slate-600 leading-relaxed">{analysis.content}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[10px] text-slate-400 flex items-center gap-1">
          <Zap className="w-3 h-3" />
          <span>Cập nhật lần cuối: Hôm nay 14:30 • Dựa trên dữ liệu thời gian thực</span>
        </div>
      </div>
    </div>
  );
}
