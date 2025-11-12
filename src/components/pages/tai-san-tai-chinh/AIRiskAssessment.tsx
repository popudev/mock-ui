import { AlertTriangle, Bot } from "lucide-react";

export default function AIRiskAssessment() {
  const riskFactors = [
    {
      category: "Rủi ro tổng thể",
      level: 3.2,
      maxLevel: 5,
      status: "Trung bình",
      statusColor: "bg-yellow-100 text-yellow-700",
      description: "Danh mục có mức rủi ro ở mức chấp nhận được, phù hợp với mục tiêu đầu tư",
    },
    {
      category: "Rủi ro tập trung",
      level: 2.8,
      maxLevel: 5,
      status: "Thấp",
      statusColor: "bg-green-100 text-green-700",
      description: "Đã đa dạng hóa tốt, không tập trung quá nhiều vào một loại tài sản",
    },
    {
      category: "Rủi ro thanh khoản",
      level: 2.5,
      maxLevel: 5,
      status: "Thấp",
      statusColor: "bg-green-100 text-green-700",
      description: "Tỷ trọng tài sản có tính thanh khoản cao chiếm 65% danh mục",
    },
    {
      category: "Rủi ro biến động",
      level: 3.5,
      maxLevel: 5,
      status: "Trung bình",
      statusColor: "bg-yellow-100 text-yellow-700",
      description: "Phái sinh và một số cổ phiếu có biến động cao, cần theo dõi",
    },
  ];

  const highRiskAssets = [
    { name: "Phái Sinh", risk: "Cao", reason: "Biến động giá lớn, đòn bẩy cao" },
    { name: "Tài sản số", risk: "Cao", reason: "Thị trường chưa ổn định, thanh khoản thấp" },
  ];

  const getRiskBarColor = (level: number, maxLevel: number) => {
    const percentage = (level / maxLevel) * 100;
    if (percentage <= 40) return "bg-green-500";
    if (percentage <= 70) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-500" />
            <span>Đánh giá rủi ro AI</span>
          </div>
          <div className="text-xs text-slate-400">Phân tích chi tiết các loại rủi ro</div>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-3">
        {riskFactors.map((factor, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium">{factor.category}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${factor.statusColor}`}>
                {factor.status}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getRiskBarColor(factor.level, factor.maxLevel)}`}
                  style={{ width: `${(factor.level / factor.maxLevel) * 100}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 font-medium w-8 text-right">
                {factor.level}/{factor.maxLevel}
              </span>
            </div>
            <div className="text-[11px] text-slate-500">{factor.description}</div>
          </div>
        ))}
      </div>

      {highRiskAssets.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="text-xs font-semibold mb-2 text-red-600 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            <span>Tài sản rủi ro cao cần chú ý</span>
          </div>
          <div className="flex flex-col gap-2">
            {highRiskAssets.map((asset, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-2 bg-red-50 border border-red-100 rounded-lg"
              >
                <div className="flex-1">
                  <div className="text-xs font-semibold text-red-700">{asset.name}</div>
                  <div className="text-[11px] text-red-600 mt-0.5">{asset.reason}</div>
                </div>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-red-200 text-red-700">
                  {asset.risk}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[10px] text-slate-400 flex items-center gap-1">
          <Bot className="w-3 h-3" />
          <span>Đánh giá được cập nhật theo thời gian thực dựa trên dữ liệu thị trường</span>
        </div>
      </div>
    </div>
  );
}
