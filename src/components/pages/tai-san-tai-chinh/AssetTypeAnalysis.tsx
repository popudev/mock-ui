"use client";

const getAnalysisData = (assetType: string) => {
  const defaultData = {
    insights: ["Chưa có phân tích"],
    recommendations: ["Chưa có khuyến nghị"],
    risks: ["Chưa có đánh giá rủi ro"],
  };

  const dataMap: Record<string, typeof defaultData> = {
    "co-phieu": {
      insights: [
        "Danh mục cổ phiếu đang có hiệu suất tốt với lợi nhuận trung bình +12.5%",
        "Cổ phiếu VRE và VIC đang dẫn đầu về hiệu suất",
        "Tỷ trọng cổ phiếu chiếm 38.5% tổng danh mục tài sản tài chính",
      ],
      recommendations: [
        "Nên đa dạng hóa thêm vào các cổ phiếu ngành công nghệ",
        "Xem xét tăng tỷ trọng cổ phiếu VN30 để giảm rủi ro",
        "Theo dõi sát sao các cổ phiếu có biến động lớn",
      ],
      risks: [
        "Rủi ro trung bình: Thị trường cổ phiếu có thể biến động mạnh",
        "Cần theo dõi các yếu tố vĩ mô ảnh hưởng đến thị trường",
        "Đảm bảo đa dạng hóa để giảm rủi ro tập trung",
      ],
    },
    "trai-phieu": {
      insights: [
        "Trái phiếu đang mang lại lợi nhuận ổn định +2.8%",
        "Trái phiếu Chính phủ có độ an toàn cao",
        "Tỷ trọng trái phiếu chiếm 25% tổng danh mục",
      ],
      recommendations: [
        "Có thể tăng tỷ trọng trái phiếu để cân bằng rủi ro",
        "Xem xét đầu tư thêm trái phiếu doanh nghiệp có lãi suất cao hơn",
        "Nắm giữ đến đáo hạn để đảm bảo lợi nhuận",
      ],
      risks: [
        "Rủi ro thấp: Trái phiếu có độ an toàn cao",
        "Rủi ro lãi suất: Khi lãi suất tăng, giá trái phiếu có thể giảm",
        "Rủi ro thanh khoản: Một số trái phiếu có thể khó bán",
      ],
    },
    "phai-sinh": {
      insights: [
        "Phái sinh đang có hiệu suất tốt +8.5%",
        "Hợp đồng tương lai VN30 đang hoạt động tốt",
        "Tỷ trọng phái sinh chiếm 12.8% tổng danh mục",
      ],
      recommendations: [
        "Sử dụng phái sinh để phòng ngừa rủi ro cho danh mục",
        "Không nên đầu tư quá nhiều vào phái sinh do rủi ro cao",
        "Theo dõi margin call và quản lý rủi ro cẩn thận",
      ],
      risks: [
        "Rủi ro cao: Phái sinh có đòn bẩy cao, có thể mất nhiều hơn số vốn đầu tư",
        "Rủi ro thanh khoản: Có thể khó đóng vị thế khi cần",
        "Cần có kiến thức chuyên sâu về phái sinh",
      ],
    },
    "chung-chi-quy-etf": {
      insights: [
        "Quỹ ETF đang có hiệu suất xuất sắc +15.0%",
        "ETF VN và VN30 đều đang hoạt động tốt",
        "Tỷ trọng quỹ ETF chiếm 16.2% tổng danh mục",
      ],
      recommendations: [
        "Có thể tăng tỷ trọng ETF để đa dạng hóa",
        "Xem xét đầu tư thêm vào các quỹ ETF quốc tế",
        "ETF là công cụ tốt để tiếp cận thị trường rộng",
      ],
      risks: [
        "Rủi ro trung bình: Phụ thuộc vào hiệu suất của chỉ số",
        "Rủi ro thanh khoản: ETF có thanh khoản tốt",
        "Phí quản lý có thể ảnh hưởng đến lợi nhuận dài hạn",
      ],
    },
    "tai-san-so": {
      insights: [
        "Tài sản số đang có hiệu suất rất tốt +25.0%",
        "Bitcoin và Ethereum đều đang tăng giá",
        "Tỷ trọng tài sản số chiếm 6.1% tổng danh mục",
      ],
      recommendations: [
        "Tài sản số có rủi ro cao, nên giữ tỷ trọng nhỏ",
        "Xem xét đa dạng hóa vào các altcoin tiềm năng",
        "Lưu trữ an toàn trong ví lạnh để bảo vệ tài sản",
      ],
      risks: [
        "Rủi ro rất cao: Biến động giá cực lớn, có thể mất toàn bộ vốn",
        "Rủi ro bảo mật: Nguy cơ bị hack hoặc mất khóa",
        "Rủi ro pháp lý: Quy định về crypto có thể thay đổi",
      ],
    },
    vang: {
      insights: [
        "Vàng đang có hiệu suất ổn định +5.2%",
        "Vàng là tài sản phòng ngừa lạm phát tốt",
        "Tỷ trọng vàng chiếm 1.4% tổng danh mục",
      ],
      recommendations: [
        "Có thể tăng tỷ trọng vàng để phòng ngừa rủi ro",
        "Vàng là tài sản an toàn trong thời kỳ bất ổn",
        "Nên nắm giữ vàng vật chất hoặc vàng quỹ",
      ],
      risks: [
        "Rủi ro thấp: Vàng là tài sản an toàn",
        "Rủi ro thanh khoản: Có thể mất thời gian để bán",
        "Chi phí lưu trữ vàng vật chất",
      ],
    },
  };

  return dataMap[assetType] || defaultData;
};

export default function AssetTypeAnalysis({ assetType }: { assetType: string }) {
  const analysis = getAnalysisData(assetType);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Phân tích & Đánh giá</div>
          <div className="text-xs text-slate-400">Insights và khuyến nghị từ AI</div>
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-4">
        {/* Insights */}
        <div>
          <div className="text-xs font-semibold text-slate-700 mb-2">💡 Insights</div>
          <ul className="flex flex-col gap-1.5">
            {analysis.insights.map((insight, index) => (
              <li key={index} className="text-[11px] text-slate-600 flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommendations */}
        <div>
          <div className="text-xs font-semibold text-slate-700 mb-2">📋 Khuyến nghị</div>
          <ul className="flex flex-col gap-1.5">
            {analysis.recommendations.map((rec, index) => (
              <li key={index} className="text-[11px] text-slate-600 flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Risks */}
        <div>
          <div className="text-xs font-semibold text-slate-700 mb-2">⚠️ Rủi ro</div>
          <ul className="flex flex-col gap-1.5">
            {analysis.risks.map((risk, index) => (
              <li key={index} className="text-[11px] text-slate-600 flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">•</span>
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
