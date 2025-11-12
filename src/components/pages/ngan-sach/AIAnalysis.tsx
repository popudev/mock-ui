import { Bot, Zap } from "lucide-react";

export default function AIAnalysis() {
  const analyses = [
    {
      title: "Đánh giá tuân thủ ngân sách",
      content:
        "Bạn đang tuân thủ ngân sách tốt với hầu hết các danh mục đều trong giới hạn cho phép. Một số danh mục đã vượt quá ngân sách, cần điều chỉnh trong tháng tới.",
      score: "Tốt",
      scoreColor: "text-green-600",
    },
    {
      title: "Phân tích xu hướng chi tiêu",
      content:
        "Xu hướng chi tiêu đang ổn định và có kiểm soát. Tuy nhiên, một số danh mục như giải trí và mua sắm có xu hướng tăng, cần theo dõi và điều chỉnh để đảm bảo cân bằng ngân sách.",
      score: "Khá tốt",
      scoreColor: "text-blue-600",
    },
    {
      title: "Đánh giá phân bổ ngân sách",
      content:
        "Phân bổ ngân sách đang hợp lý với các khoản cần thiết chiếm tỷ trọng phù hợp. Khuyến nghị tăng tỷ trọng tiết kiệm và đầu tư lên ít nhất 20% tổng ngân sách.",
      score: "Ổn định",
      scoreColor: "text-blue-600",
    },
    {
      title: "Dự báo ngân sách tháng tới",
      content:
        "Dựa trên xu hướng hiện tại, ngân sách tháng tới có thể sẽ tăng nhẹ do các khoản chi định kỳ. Khuyến nghị điều chỉnh ngân sách các danh mục không cần thiết để đảm bảo cân bằng.",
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
          <div className="text-xs text-slate-400">Đánh giá quản lý ngân sách</div>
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
