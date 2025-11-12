import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể công nợ",
      content:
        "Tổng công nợ đang ở mức chấp nhận được so với tổng tài sản. Tỷ lệ nợ/tài sản đang trong ngưỡng an toàn, tuy nhiên cần có kế hoạch trả nợ rõ ràng để giảm rủi ro tài chính.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
    },
    {
      title: "Phân tích lãi suất công nợ",
      content:
        "Một số khoản nợ có lãi suất cao đang ảnh hưởng đến chi phí tài chính. Khuyến nghị ưu tiên trả các khoản nợ lãi suất cao trước để giảm tổng chi phí và cải thiện dòng tiền.",
      score: "Cần cải thiện",
      scoreColor: "text-yellow-600",
    },
    {
      title: "Đánh giá khả năng trả nợ",
      content:
        "Khả năng trả nợ đang tốt với dòng tiền đủ để đáp ứng các nghĩa vụ trả nợ định kỳ. Tuy nhiên, cần đảm bảo có quỹ dự phòng để xử lý các trường hợp khẩn cấp.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích công nợ phải thu",
      content:
        "Công nợ phải thu đang ở mức hợp lý. Khuyến nghị theo dõi sát sao các khoản nợ quá hạn và có biện pháp thu hồi kịp thời để đảm bảo dòng tiền.",
      score: "Khá tốt",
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
          <div className="text-xs text-slate-400">Đánh giá tình hình công nợ</div>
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
