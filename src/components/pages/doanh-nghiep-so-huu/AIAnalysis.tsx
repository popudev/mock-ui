import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể doanh nghiệp",
      content:
        "Các doanh nghiệp sở hữu đang hoạt động tốt với doanh thu và lợi nhuận tăng trưởng ổn định. Tỷ suất sinh lời đang ở mức tốt, phản ánh hiệu quả quản lý và vận hành tốt.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích tài chính doanh nghiệp",
      content:
        "Tình hình tài chính các doanh nghiệp đang lành mạnh với tỷ lệ nợ hợp lý và dòng tiền dương. Khả năng thanh toán tốt, đảm bảo tính bền vững trong dài hạn.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá hiệu suất hoạt động",
      content:
        "Hiệu suất hoạt động đang tốt với các chỉ số quan trọng như ROE, ROA đều ở mức tích cực. Khuyến nghị tiếp tục tối ưu hóa quy trình và tăng cường quản lý để duy trì tăng trưởng.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích rủi ro kinh doanh",
      content:
        "Rủi ro kinh doanh đang ở mức chấp nhận được. Tuy nhiên, cần đa dạng hóa nguồn thu nhập và có kế hoạch dự phòng cho các biến động thị trường để giảm thiểu rủi ro.",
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
          <div className="text-xs text-slate-400">Đánh giá doanh nghiệp sở hữu</div>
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
