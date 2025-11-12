import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể tài sản",
      content:
        "Tổng tài sản của bạn đang tăng trưởng tích cực với cơ cấu đa dạng và hợp lý. Sự phân bổ giữa các loại tài sản đang cân đối, giúp giảm thiểu rủi ro và tối ưu hóa lợi nhuận.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích hiệu suất đầu tư",
      content:
        "Hiệu suất đầu tư đang ở mức tốt với tỷ suất sinh lời tích cực. Các khoản đầu tư đang phát triển ổn định, phản ánh chiến lược đầu tư hợp lý và hiệu quả.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá đa dạng hóa",
      content:
        "Danh mục đầu tư đã được đa dạng hóa tốt với nhiều loại tài sản khác nhau. Tuy nhiên, có thể cân nhắc tăng tỷ trọng một số loại tài sản để tối ưu hóa hơn nữa.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích rủi ro tổng thể",
      content:
        "Mức độ rủi ro tổng thể đang ở mức chấp nhận được, phù hợp với mục tiêu đầu tư. Khuyến nghị tiếp tục theo dõi và điều chỉnh danh mục để đảm bảo cân bằng giữa rủi ro và lợi nhuận.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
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
          <div className="text-xs text-slate-400">Đánh giá tổng quan danh mục đầu tư</div>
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
