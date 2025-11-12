import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể tài chính",
      content:
        "Tình hình tài chính của bạn đang ở mức ổn định với tổng tài sản tăng trưởng tích cực. Dòng tiền đang được quản lý tốt, tuy nhiên cần chú ý đến tỷ lệ chi tiêu so với thu nhập.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích dòng tiền",
      content:
        "Dòng tiền vào đang vượt dòng tiền ra, đây là dấu hiệu tích cực. Tuy nhiên, cần đảm bảo có đủ quỹ dự phòng cho các trường hợp khẩn cấp, khuyến nghị duy trì ít nhất 3-6 tháng chi phí sinh hoạt.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá cơ cấu chi tiêu",
      content:
        "Cơ cấu chi tiêu đang hợp lý với các khoản cần thiết chiếm tỷ trọng phù hợp. Tuy nhiên, có thể tối ưu hóa bằng cách giảm các khoản chi không cần thiết và tăng tỷ trọng đầu tư.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
    },
    {
      title: "Phân tích công nợ",
      content:
        "Tỷ lệ công nợ đang ở mức chấp nhận được. Khuyến nghị ưu tiên trả các khoản nợ lãi suất cao trước để giảm chi phí tài chính và cải thiện điểm tín dụng.",
      score: "Cần cải thiện",
      scoreColor: "text-yellow-600",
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
          <div className="text-xs text-slate-400">Đánh giá toàn diện tình hình tài chính</div>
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
