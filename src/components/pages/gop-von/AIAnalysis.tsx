import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể danh mục góp vốn",
      content:
        "Danh mục góp vốn đang đa dạng với nhiều dự án và công ty khác nhau. Tổng giá trị đầu tư đang tăng trưởng tốt, phản ánh chiến lược đầu tư hợp lý và hiệu quả.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích hiệu suất đầu tư",
      content:
        "Tỷ suất sinh lời từ các khoản góp vốn đang ở mức tốt với nhiều dự án có triển vọng. Một số khoản đầu tư đã bắt đầu sinh lời, khuyến nghị tiếp tục theo dõi và tối ưu hóa danh mục.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá phân bổ cổ phần",
      content:
        "Phân bổ cổ phần đang hợp lý với không quá tập trung vào một dự án. Khuyến nghị tiếp tục đa dạng hóa để giảm rủi ro và tăng cơ hội sinh lời từ nhiều nguồn khác nhau.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
    },
    {
      title: "Phân tích rủi ro đầu tư",
      content:
        "Rủi ro đầu tư đang ở mức chấp nhận được. Tuy nhiên, đầu tư góp vốn có tính rủi ro cao hơn, cần đảm bảo chỉ đầu tư số tiền có thể chấp nhận mất và có kế hoạch quản lý rủi ro rõ ràng.",
      score: "Cần chú ý",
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
          <div className="text-xs text-slate-400">Đánh giá danh mục góp vốn</div>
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
