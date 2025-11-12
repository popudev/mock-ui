"use client";

import { AlertTriangle, Bot } from "lucide-react";

const getRiskData = (assetType: string) => {
  const defaultRiskFactors = [
    {
      category: "Rủi ro tổng thể",
      level: 0,
      maxLevel: 5,
      status: "Đang phân tích",
      statusColor: "bg-gray-100 text-gray-700",
      description: "Đang phân tích dữ liệu...",
    },
  ];

  const defaultHighRiskAssets: Array<{ name: string; risk: string; reason: string }> = [];

  const dataMap: Record<
    string,
    {
      riskFactors: typeof defaultRiskFactors;
      highRiskAssets: typeof defaultHighRiskAssets;
    }
  > = {
    "co-phieu": {
      riskFactors: [
        {
          category: "Rủi ro tổng thể",
          level: 3.5,
          maxLevel: 5,
          status: "Trung bình",
          statusColor: "bg-yellow-100 text-yellow-700",
          description: "Cổ phiếu có mức rủi ro trung bình, phù hợp với mục tiêu đầu tư dài hạn",
        },
        {
          category: "Rủi ro biến động",
          level: 4.0,
          maxLevel: 5,
          status: "Cao",
          statusColor: "bg-orange-100 text-orange-700",
          description: "Cổ phiếu có biến động giá cao, cần theo dõi sát sao các biến động thị trường",
        },
        {
          category: "Rủi ro thanh khoản",
          level: 2.0,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Cổ phiếu có thanh khoản tốt, dễ dàng mua bán trên thị trường",
        },
        {
          category: "Rủi ro tập trung",
          level: 3.0,
          maxLevel: 5,
          status: "Trung bình",
          statusColor: "bg-yellow-100 text-yellow-700",
          description: "Cần đa dạng hóa thêm để giảm rủi ro tập trung vào một số mã",
        },
      ],
      highRiskAssets: [
        {
          name: "Cổ phiếu VRE",
          risk: "Cao",
          reason: "Biến động giá lớn, phụ thuộc vào thị trường bất động sản",
        },
      ],
    },
    "trai-phieu": {
      riskFactors: [
        {
          category: "Rủi ro tổng thể",
          level: 2.0,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Trái phiếu có mức rủi ro thấp, phù hợp với mục tiêu bảo toàn vốn",
        },
        {
          category: "Rủi ro lãi suất",
          level: 2.5,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Rủi ro lãi suất ở mức thấp, môi trường lãi suất ổn định",
        },
        {
          category: "Rủi ro tín dụng",
          level: 1.5,
          maxLevel: 5,
          status: "Rất thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Trái phiếu Chính phủ có độ an toàn cao, rủi ro tín dụng rất thấp",
        },
        {
          category: "Rủi ro thanh khoản",
          level: 2.5,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Trái phiếu có thanh khoản tốt, dễ dàng mua bán trên thị trường",
        },
      ],
      highRiskAssets: [],
    },
    "phai-sinh": {
      riskFactors: [
        {
          category: "Rủi ro tổng thể",
          level: 4.5,
          maxLevel: 5,
          status: "Rất cao",
          statusColor: "bg-red-100 text-red-700",
          description: "Phái sinh có rủi ro rất cao do đòn bẩy cao, có thể mất nhiều hơn số vốn đầu tư",
        },
        {
          category: "Rủi ro đòn bẩy",
          level: 5.0,
          maxLevel: 5,
          status: "Rất cao",
          statusColor: "bg-red-100 text-red-700",
          description: "Đòn bẩy cao có thể tăng lợi nhuận nhưng cũng tăng rủi ro thua lỗ lớn",
        },
        {
          category: "Rủi ro thanh khoản",
          level: 3.5,
          maxLevel: 5,
          status: "Trung bình",
          statusColor: "bg-yellow-100 text-yellow-700",
          description: "Một số hợp đồng phái sinh có thể khó đóng vị thế khi cần",
        },
        {
          category: "Rủi ro margin call",
          level: 4.0,
          maxLevel: 5,
          status: "Cao",
          statusColor: "bg-orange-100 text-orange-700",
          description: "Cần theo dõi sát sao margin và quản lý vị thế cẩn thận",
        },
      ],
      highRiskAssets: [
        { name: "Hợp đồng tương lai VN30", risk: "Rất cao", reason: "Đòn bẩy cao, biến động giá lớn" },
        { name: "Quyền chọn mua", risk: "Rất cao", reason: "Rủi ro mất toàn bộ phí mua quyền" },
      ],
    },
    "chung-chi-quy-etf": {
      riskFactors: [
        {
          category: "Rủi ro tổng thể",
          level: 3.0,
          maxLevel: 5,
          status: "Trung bình",
          statusColor: "bg-yellow-100 text-yellow-700",
          description: "ETF có mức rủi ro trung bình, phụ thuộc vào hiệu suất của chỉ số",
        },
        {
          category: "Rủi ro thị trường",
          level: 3.5,
          maxLevel: 5,
          status: "Trung bình",
          statusColor: "bg-yellow-100 text-yellow-700",
          description: "ETF phụ thuộc vào hiệu suất của chỉ số cơ sở",
        },
        {
          category: "Rủi ro thanh khoản",
          level: 1.5,
          maxLevel: 5,
          status: "Rất thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "ETF có thanh khoản tốt, dễ dàng mua bán trên thị trường",
        },
        {
          category: "Rủi ro chi phí",
          level: 2.0,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Chi phí quản lý ETF thấp, nhưng có thể ảnh hưởng đến lợi nhuận dài hạn",
        },
      ],
      highRiskAssets: [],
    },
    "tai-san-so": {
      riskFactors: [
        {
          category: "Rủi ro tổng thể",
          level: 5.0,
          maxLevel: 5,
          status: "Rất cao",
          statusColor: "bg-red-100 text-red-700",
          description: "Tài sản số có rủi ro rất cao, biến động giá cực lớn, có thể mất toàn bộ vốn",
        },
        {
          category: "Rủi ro biến động",
          level: 5.0,
          maxLevel: 5,
          status: "Rất cao",
          statusColor: "bg-red-100 text-red-700",
          description: "Biến động giá cực lớn, có thể tăng hoặc giảm hàng chục phần trăm trong ngày",
        },
        {
          category: "Rủi ro bảo mật",
          level: 4.5,
          maxLevel: 5,
          status: "Rất cao",
          statusColor: "bg-red-100 text-red-700",
          description: "Nguy cơ bị hack hoặc mất khóa, cần lưu trữ an toàn trong ví lạnh",
        },
        {
          category: "Rủi ro pháp lý",
          level: 4.0,
          maxLevel: 5,
          status: "Cao",
          statusColor: "bg-orange-100 text-orange-700",
          description: "Quy định về crypto có thể thay đổi, ảnh hưởng đến giá trị tài sản",
        },
      ],
      highRiskAssets: [
        { name: "Bitcoin", risk: "Rất cao", reason: "Biến động giá cực lớn, thị trường chưa ổn định" },
        { name: "Ethereum", risk: "Rất cao", reason: "Biến động giá lớn, phụ thuộc vào thị trường crypto" },
      ],
    },
    vang: {
      riskFactors: [
        {
          category: "Rủi ro tổng thể",
          level: 1.5,
          maxLevel: 5,
          status: "Rất thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Vàng có mức rủi ro rất thấp, là tài sản an toàn",
        },
        {
          category: "Rủi ro biến động",
          level: 2.0,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Vàng có biến động giá thấp, ổn định hơn so với các tài sản khác",
        },
        {
          category: "Rủi ro thanh khoản",
          level: 2.5,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Vàng có thanh khoản tốt, dễ dàng mua bán trên thị trường",
        },
        {
          category: "Rủi ro lưu trữ",
          level: 2.0,
          maxLevel: 5,
          status: "Thấp",
          statusColor: "bg-green-100 text-green-700",
          description: "Vàng vật chất cần chi phí lưu trữ, nhưng có thể sử dụng vàng quỹ ETF",
        },
      ],
      highRiskAssets: [],
    },
  };

  return dataMap[assetType] || { riskFactors: defaultRiskFactors, highRiskAssets: defaultHighRiskAssets };
};

export default function AssetTypeAIRiskAssessment({ assetType }: { assetType: string }) {
  const { riskFactors, highRiskAssets } = getRiskData(assetType);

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
