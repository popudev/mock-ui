"use client";

import { Lightbulb, Bot } from "lucide-react";

const getRecommendationsData = (assetType: string) => {
  const defaultRecs: Array<{
    action: string;
    asset: string;
    reason: string;
    priority: string;
    priorityColor: string;
    risk: string;
    expectedReturn: string;
  }> = [];

  const dataMap: Record<string, typeof defaultRecs> = {
    "co-phieu": [
      {
        action: "Tăng tỷ trọng",
        asset: "Cổ phiếu VN30",
        reason: "Hiệu suất tốt (+14%), rủi ro trung bình, phù hợp với mục tiêu dài hạn",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Trung bình",
        expectedReturn: "+12-15%",
      },
      {
        action: "Giữ nguyên",
        asset: "Cổ phiếu VIC",
        reason: "Đang có xu hướng tích cực, nên duy trì tỷ trọng hiện tại",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Trung bình",
        expectedReturn: "+10-12%",
      },
      {
        action: "Tăng tỷ trọng",
        asset: "Cổ phiếu VRE",
        reason: "Hiệu suất vượt trội (+20%), có tiềm năng tăng trưởng mạnh",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Trung bình",
        expectedReturn: "+15-20%",
      },
      {
        action: "Xem xét mua",
        asset: "Cổ phiếu ngành công nghệ",
        reason: "Bổ sung vào danh mục để tăng tính đa dạng và tiếp cận ngành tăng trưởng",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Trung bình",
        expectedReturn: "+12-18%",
      },
    ],
    "trai-phieu": [
      {
        action: "Giữ nguyên",
        asset: "Trái phiếu Chính phủ",
        reason: "Độ an toàn cao, lợi nhuận ổn định, phù hợp với mục tiêu bảo toàn vốn",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Thấp",
        expectedReturn: "+2.5-3%",
      },
      {
        action: "Tăng tỷ trọng",
        asset: "Trái phiếu Doanh nghiệp",
        reason: "Lãi suất cao hơn, có thể tăng lợi nhuận mà vẫn giữ rủi ro ở mức chấp nhận được",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Thấp-Trung bình",
        expectedReturn: "+3-5%",
      },
      {
        action: "Xem xét mua",
        asset: "Trái phiếu doanh nghiệp AAA",
        reason: "Bổ sung vào danh mục để tăng thu nhập cố định, lãi suất hấp dẫn",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Thấp",
        expectedReturn: "+4-6%",
      },
    ],
    "phai-sinh": [
      {
        action: "Giảm tỷ trọng",
        asset: "Hợp đồng tương lai VN30",
        reason: "Biến động cao, khuyến nghị giảm tỷ trọng để quản lý rủi ro tốt hơn",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Cao",
        expectedReturn: "+8-12%",
      },
      {
        action: "Giữ nguyên",
        asset: "Quyền chọn mua",
        reason: "Đang hoạt động tốt, nhưng cần theo dõi sát sao và quản lý vị thế cẩn thận",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Cao",
        expectedReturn: "+10-15%",
      },
      {
        action: "Sử dụng để phòng ngừa",
        asset: "Hợp đồng phái sinh",
        reason: "Sử dụng phái sinh để phòng ngừa rủi ro cho danh mục cổ phiếu, không nên đầu tư quá nhiều",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Cao",
        expectedReturn: "Phòng ngừa",
      },
    ],
    "chung-chi-quy-etf": [
      {
        action: "Tăng tỷ trọng",
        asset: "Quỹ ETF VN",
        reason: "Hiệu suất tốt (+15%), rủi ro thấp, phù hợp với mục tiêu dài hạn",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Trung bình",
        expectedReturn: "+12-15%",
      },
      {
        action: "Tăng tỷ trọng",
        asset: "Quỹ ETF VN30",
        reason: "Hiệu suất tốt, chi phí quản lý thấp, phù hợp với mục tiêu đầu tư dài hạn",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Trung bình",
        expectedReturn: "+12-15%",
      },
      {
        action: "Xem xét mua",
        asset: "Quỹ ETF quốc tế",
        reason: "Bổ sung vào danh mục để đa dạng hóa và tiếp cận thị trường quốc tế",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Trung bình",
        expectedReturn: "+10-14%",
      },
    ],
    "tai-san-so": [
      {
        action: "Giữ nguyên",
        asset: "Bitcoin",
        reason: "Đang có hiệu suất tốt (+25%), nhưng cần quản lý rủi ro cao và không nên đầu tư quá nhiều",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Rất cao",
        expectedReturn: "+20-30%",
      },
      {
        action: "Giữ nguyên",
        asset: "Ethereum",
        reason: "Đang tăng giá mạnh (+20%), nhưng biến động cao, cần quản lý rủi ro cẩn thận",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Rất cao",
        expectedReturn: "+15-25%",
      },
      {
        action: "Lưu trữ an toàn",
        asset: "Ví lạnh",
        reason: "Lưu trữ tài sản số trong ví lạnh để bảo vệ tài sản khỏi nguy cơ bị hack",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Bảo mật",
        expectedReturn: "An toàn",
      },
    ],
    vang: [
      {
        action: "Tăng tỷ trọng",
        asset: "Vàng SJC",
        reason: "Tỷ trọng quá thấp (1.4%), nên tăng lên 3-5% để phòng ngừa rủi ro và đa dạng hóa",
        priority: "Cao",
        priorityColor: "bg-red-100 text-red-600",
        risk: "Thấp",
        expectedReturn: "+5-8%",
      },
      {
        action: "Giữ nguyên",
        asset: "Vàng vật chất",
        reason: "Vàng là tài sản an toàn, phù hợp với mục tiêu bảo toàn vốn và phòng ngừa lạm phát",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Thấp",
        expectedReturn: "+4-6%",
      },
      {
        action: "Xem xét mua",
        asset: "Vàng quỹ ETF",
        reason: "Bổ sung vào danh mục để tiếp cận vàng với thanh khoản tốt và chi phí thấp",
        priority: "Trung bình",
        priorityColor: "bg-yellow-100 text-yellow-600",
        risk: "Thấp",
        expectedReturn: "+5-7%",
      },
    ],
  };

  return dataMap[assetType] || defaultRecs;
};

export default function AssetTypeAIRecommendations({ assetType }: { assetType: string }) {
  const recommendations = getRecommendationsData(assetType);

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
          <div className="text-xs text-slate-400">Đề xuất tối ưu hóa loại tài sản</div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 mt-3">
        {recommendations.length > 0 ? (
          recommendations.map((rec, index) => (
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
          ))
        ) : (
          <div className="py-8 text-center text-sm text-slate-400">Chưa có khuyến nghị</div>
        )}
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
