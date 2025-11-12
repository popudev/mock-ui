import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tỷ lệ tiết kiệm",
      content:
        "Tỷ lệ tiết kiệm hiện tại đang ở mức tốt. Thu nhập đang vượt chi tiêu, tạo điều kiện để tích lũy và đầu tư. Khuyến nghị duy trì tỷ lệ tiết kiệm ít nhất 20% thu nhập.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích xu hướng chi tiêu",
      content:
        "Chi tiêu đang có xu hướng tăng nhẹ theo thời gian, phù hợp với lạm phát. Tuy nhiên, cần kiểm soát các khoản chi không cần thiết và tối ưu hóa chi phí sinh hoạt để tăng khả năng tiết kiệm.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá thu nhập định kỳ",
      content:
        "Thu nhập định kỳ đang ổn định và đa dạng. Khuyến nghị phát triển thêm nguồn thu nhập thụ động để tăng tính độc lập tài chính và giảm rủi ro.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Phân tích chi tiêu theo danh mục",
      content:
        "Cơ cấu chi tiêu đang hợp lý với các khoản cần thiết chiếm tỷ trọng phù hợp. Có thể tối ưu hóa bằng cách giảm chi phí không cần thiết và tăng tỷ trọng đầu tư cho tương lai.",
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
          <div className="text-xs text-slate-400">Đánh giá thu nhập và chi tiêu</div>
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
