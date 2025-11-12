import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tổng thể danh mục BĐS",
      content:
        "Danh mục bất động sản đang đa dạng và có giá trị tốt. Tổng giá trị tài sản đang tăng trưởng ổn định, phù hợp với xu hướng thị trường. Khuyến nghị tiếp tục đa dạng hóa theo vị trí và loại hình.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích hiệu suất đầu tư",
      content:
        "Tỷ suất sinh lời từ bất động sản đang ở mức tốt với thu nhập cho thuê ổn định và giá trị tài sản tăng trưởng. Một số tài sản có tiềm năng tăng giá cao, nên giữ trong dài hạn.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá thanh khoản",
      content:
        "Bất động sản có tính thanh khoản thấp tự nhiên. Khuyến nghị duy trì tỷ trọng BĐS phù hợp với mục tiêu đầu tư dài hạn và đảm bảo có đủ tài sản thanh khoản khác để đáp ứng nhu cầu ngắn hạn.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
    },
    {
      title: "Phân tích thu nhập cho thuê",
      content:
        "Thu nhập cho thuê đang ổn định và có xu hướng tăng nhẹ. Tỷ suất cho thuê đang ở mức hợp lý so với giá trị tài sản. Khuyến nghị tối ưu hóa quản lý để tăng hiệu quả cho thuê.",
      score: "Tốt",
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
          <div className="text-xs text-slate-400">Đánh giá danh mục bất động sản</div>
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
