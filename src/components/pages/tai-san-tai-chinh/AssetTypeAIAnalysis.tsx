"use client";

import { Bot, Zap } from "lucide-react";

const getAnalysisData = (assetType: string) => {
  const defaultAnalyses = [
    {
      title: "Đánh giá tổng thể",
      content: "Đang phân tích dữ liệu...",
      score: "Đang xử lý",
      scoreColor: "text-gray-600",
    },
  ];

  const dataMap: Record<string, typeof defaultAnalyses> = {
    "co-phieu": [
      {
        title: "Đánh giá tổng thể danh mục cổ phiếu",
        content:
          "Danh mục cổ phiếu của bạn đang có hiệu suất tốt với tỷ suất sinh lời trung bình 12.5%. Các cổ phiếu VN30 và VIC đang dẫn đầu về hiệu suất, trong khi VRE có tiềm năng tăng trưởng mạnh.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích đa dạng hóa cổ phiếu",
        content:
          "Danh mục đã được đa dạng hóa tốt với 4 mã cổ phiếu khác nhau. Tuy nhiên, nên cân nhắc thêm các cổ phiếu ngành công nghệ và tài chính để tăng tính đa dạng.",
        score: "Khá tốt",
        scoreColor: "text-blue-600",
      },
      {
        title: "Đánh giá hiệu suất theo mã",
        content:
          "VN30 và VRE đang có hiệu suất vượt trội (+14-20%). VIC và VHM ổn định với lợi nhuận dự kiến. Nên duy trì tỷ trọng hiện tại và theo dõi sát sao các biến động.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích xu hướng thị trường cổ phiếu",
        content:
          "Thị trường cổ phiếu đang trong giai đoạn tích cực với thanh khoản tốt. Các chỉ số kỹ thuật cho thấy xu hướng tăng trong ngắn hạn. Nên duy trì tỷ trọng hiện tại.",
        score: "Tích cực",
        scoreColor: "text-green-600",
      },
    ],
    "trai-phieu": [
      {
        title: "Đánh giá tổng thể danh mục trái phiếu",
        content:
          "Danh mục trái phiếu của bạn đang có hiệu suất ổn định với tỷ suất sinh lời 2.8%. Trái phiếu Chính phủ có độ an toàn cao, phù hợp với mục tiêu bảo toàn vốn.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích cơ cấu trái phiếu",
        content:
          "Cơ cấu trái phiếu hợp lý với tỷ trọng lớn là trái phiếu Chính phủ. Có thể cân nhắc thêm trái phiếu doanh nghiệp có lãi suất cao hơn để tăng lợi nhuận.",
        score: "Khá tốt",
        scoreColor: "text-blue-600",
      },
      {
        title: "Đánh giá rủi ro lãi suất",
        content:
          "Rủi ro lãi suất ở mức thấp. Trái phiếu có kỳ hạn dài có thể chịu ảnh hưởng khi lãi suất tăng, nhưng hiện tại môi trường lãi suất ổn định.",
        score: "Thấp",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích xu hướng thị trường trái phiếu",
        content:
          "Thị trường trái phiếu đang ổn định với thanh khoản tốt. Lãi suất dự kiến sẽ duy trì ở mức hiện tại trong ngắn hạn, hỗ trợ giá trị trái phiếu.",
        score: "Ổn định",
        scoreColor: "text-blue-600",
      },
    ],
    "phai-sinh": [
      {
        title: "Đánh giá tổng thể danh mục phái sinh",
        content:
          "Danh mục phái sinh đang có hiệu suất tốt với tỷ suất sinh lời 8.5%. Hợp đồng tương lai VN30 và quyền chọn đang hoạt động tốt, nhưng cần quản lý rủi ro cẩn thận.",
        score: "Khá tốt",
        scoreColor: "text-blue-600",
      },
      {
        title: "Phân tích rủi ro đòn bẩy",
        content:
          "Phái sinh có đòn bẩy cao, có thể tăng lợi nhuận nhưng cũng tăng rủi ro. Cần theo dõi sát sao margin và quản lý vị thế cẩn thận để tránh thua lỗ lớn.",
        score: "Cao",
        scoreColor: "text-yellow-600",
      },
      {
        title: "Đánh giá hiệu suất theo loại",
        content:
          "Hợp đồng tương lai VN30 đang có hiệu suất tốt (+8%). Quyền chọn mua cũng đang hoạt động tích cực. Nên duy trì tỷ trọng nhỏ và quản lý rủi ro.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích xu hướng thị trường phái sinh",
        content:
          "Thị trường phái sinh đang có biến động cao. Cần theo dõi sát sao các chỉ số kỹ thuật và quản lý vị thế cẩn thận. Không nên đầu tư quá nhiều vào phái sinh.",
        score: "Cần thận trọng",
        scoreColor: "text-yellow-600",
      },
    ],
    "chung-chi-quy-etf": [
      {
        title: "Đánh giá tổng thể danh mục quỹ ETF",
        content:
          "Danh mục quỹ ETF của bạn đang có hiệu suất xuất sắc với tỷ suất sinh lời 15.0%. ETF VN và VN30 đều đang hoạt động tốt, phù hợp với mục tiêu đầu tư dài hạn.",
        score: "Xuất sắc",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích đa dạng hóa quỹ ETF",
        content:
          "Danh mục đã được đa dạng hóa tốt với 2 quỹ ETF khác nhau. Có thể cân nhắc thêm các quỹ ETF quốc tế để tăng tính đa dạng và tiếp cận thị trường rộng hơn.",
        score: "Khá tốt",
        scoreColor: "text-blue-600",
      },
      {
        title: "Đánh giá hiệu suất theo quỹ",
        content:
          "ETF VN và VN30 đều đang có hiệu suất tốt (+15%). Các quỹ này phù hợp với mục tiêu đầu tư dài hạn và có chi phí quản lý thấp.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích xu hướng thị trường quỹ ETF",
        content:
          "Thị trường quỹ ETF đang phát triển mạnh với thanh khoản tốt. ETF là công cụ tốt để tiếp cận thị trường rộng với chi phí thấp. Nên duy trì và tăng tỷ trọng.",
        score: "Tích cực",
        scoreColor: "text-green-600",
      },
    ],
    "tai-san-so": [
      {
        title: "Đánh giá tổng thể danh mục tài sản số",
        content:
          "Danh mục tài sản số của bạn đang có hiệu suất rất tốt với tỷ suất sinh lời 25.0%. Bitcoin và Ethereum đều đang tăng giá mạnh, nhưng cần quản lý rủi ro cao.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích đa dạng hóa tài sản số",
        content:
          "Danh mục đã được đa dạng hóa với Bitcoin và Ethereum. Có thể cân nhắc thêm các altcoin tiềm năng nhưng cần nghiên cứu kỹ và chỉ đầu tư số tiền nhỏ.",
        score: "Khá tốt",
        scoreColor: "text-blue-600",
      },
      {
        title: "Đánh giá hiệu suất theo loại",
        content:
          "Bitcoin đang có hiệu suất tốt (+25%), Ethereum cũng tăng mạnh (+20%). Tài sản số có biến động cao, cần quản lý rủi ro cẩn thận và không nên đầu tư quá nhiều.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích xu hướng thị trường tài sản số",
        content:
          "Thị trường tài sản số đang có biến động cao. Cần theo dõi sát sao các yếu tố vĩ mô và quy định pháp lý. Nên giữ tỷ trọng nhỏ và lưu trữ an toàn trong ví lạnh.",
        score: "Cần thận trọng",
        scoreColor: "text-yellow-600",
      },
    ],
    vang: [
      {
        title: "Đánh giá tổng thể danh mục vàng",
        content:
          "Danh mục vàng của bạn đang có hiệu suất ổn định với tỷ suất sinh lời 5.2%. Vàng là tài sản phòng ngừa lạm phát tốt và có tính thanh khoản tốt.",
        score: "Tốt",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích vai trò vàng trong danh mục",
        content:
          "Vàng đang chiếm tỷ trọng nhỏ (1.4%) trong danh mục. Có thể cân nhắc tăng tỷ trọng lên 3-5% để phòng ngừa rủi ro và đa dạng hóa danh mục tốt hơn.",
        score: "Khá tốt",
        scoreColor: "text-blue-600",
      },
      {
        title: "Đánh giá rủi ro vàng",
        content:
          "Rủi ro vàng ở mức thấp. Vàng là tài sản an toàn, phù hợp với mục tiêu bảo toàn vốn và phòng ngừa lạm phát. Có thể nắm giữ dài hạn.",
        score: "Thấp",
        scoreColor: "text-green-600",
      },
      {
        title: "Phân tích xu hướng thị trường vàng",
        content:
          "Thị trường vàng đang ổn định với thanh khoản tốt. Vàng thường tăng giá trong thời kỳ bất ổn kinh tế và lạm phát cao. Nên duy trì và tăng tỷ trọng.",
        score: "Ổn định",
        scoreColor: "text-blue-600",
      },
    ],
  };

  return dataMap[assetType] || defaultAnalyses;
};

export default function AssetTypeAIAnalysis({ assetType }: { assetType: string }) {
  const analyses = getAnalysisData(assetType);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-500" />
            <span>Phân tích đánh giá AI</span>
          </div>
          <div className="text-xs text-slate-400">Đánh giá toàn diện loại tài sản</div>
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
