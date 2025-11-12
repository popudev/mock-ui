"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp, Bot } from "lucide-react";

const getPredictionData = (assetType: string) => {
  const defaultPrediction = [
    { period: "Hiện tại", actual: 0, predicted: 0 },
    { period: "1 tháng", actual: null, predicted: 0 },
    { period: "3 tháng", actual: null, predicted: 0 },
    { period: "6 tháng", actual: null, predicted: 0 },
    { period: "12 tháng", actual: null, predicted: 0 },
  ];

  const defaultScenarios: Array<{
    type: string;
    growth: string;
    probability: string;
    description: string;
    color: string;
  }> = [];

  const defaultKeyFactors: string[] = [];

  const dataMap: Record<
    string,
    {
      prediction: typeof defaultPrediction;
      scenarios: typeof defaultScenarios;
      keyFactors: typeof defaultKeyFactors;
    }
  > = {
    "co-phieu": {
      prediction: [
        { period: "Hiện tại", actual: 2.85, predicted: 2.85 },
        { period: "1 tháng", actual: null, predicted: 2.95 },
        { period: "3 tháng", actual: null, predicted: 3.1 },
        { period: "6 tháng", actual: null, predicted: 3.3 },
        { period: "12 tháng", actual: null, predicted: 3.6 },
      ],
      scenarios: [
        {
          type: "Kịch bản cơ sở",
          growth: "+10.5%",
          probability: "60%",
          description: "Dựa trên xu hướng hiện tại và phân tích kỹ thuật",
          color: "bg-blue-100 text-blue-700",
        },
        {
          type: "Kịch bản tích cực",
          growth: "+15.3%",
          probability: "25%",
          description: "Thị trường tiếp tục tăng trưởng mạnh, kinh tế phục hồi",
          color: "bg-green-100 text-green-700",
        },
        {
          type: "Kịch bản thận trọng",
          growth: "+5.2%",
          probability: "15%",
          description: "Thị trường điều chỉnh, biến động tăng",
          color: "bg-yellow-100 text-yellow-700",
        },
      ],
      keyFactors: [
        "Xu hướng thị trường cổ phiếu tích cực trong ngắn hạn",
        "Thanh khoản tốt tạo điều kiện cho cổ phiếu",
        "Rủi ro từ biến động thị trường và yếu tố vĩ mô",
        "Cần theo dõi sát sao các chỉ số kỹ thuật",
      ],
    },
    "trai-phieu": {
      prediction: [
        { period: "Hiện tại", actual: 1.85, predicted: 1.85 },
        { period: "1 tháng", actual: null, predicted: 1.86 },
        { period: "3 tháng", actual: null, predicted: 1.88 },
        { period: "6 tháng", actual: null, predicted: 1.91 },
        { period: "12 tháng", actual: null, predicted: 1.95 },
      ],
      scenarios: [
        {
          type: "Kịch bản cơ sở",
          growth: "+3.2%",
          probability: "70%",
          description: "Lãi suất ổn định, trái phiếu duy trì giá trị",
          color: "bg-blue-100 text-blue-700",
        },
        {
          type: "Kịch bản tích cực",
          growth: "+4.5%",
          probability: "20%",
          description: "Lãi suất giảm nhẹ, giá trái phiếu tăng",
          color: "bg-green-100 text-green-700",
        },
        {
          type: "Kịch bản thận trọng",
          growth: "+1.8%",
          probability: "10%",
          description: "Lãi suất tăng, giá trái phiếu giảm nhẹ",
          color: "bg-yellow-100 text-yellow-700",
        },
      ],
      keyFactors: [
        "Lãi suất ổn định hỗ trợ trái phiếu",
        "Rủi ro lãi suất ở mức thấp",
        "Trái phiếu Chính phủ có độ an toàn cao",
        "Có thể nắm giữ đến đáo hạn để đảm bảo lợi nhuận",
      ],
    },
    "phai-sinh": {
      prediction: [
        { period: "Hiện tại", actual: 0.95, predicted: 0.95 },
        { period: "1 tháng", actual: null, predicted: 0.98 },
        { period: "3 tháng", actual: null, predicted: 1.02 },
        { period: "6 tháng", actual: null, predicted: 1.08 },
        { period: "12 tháng", actual: null, predicted: 1.15 },
      ],
      scenarios: [
        {
          type: "Kịch bản cơ sở",
          growth: "+8.5%",
          probability: "50%",
          description: "Dựa trên xu hướng hiện tại, cần quản lý rủi ro cẩn thận",
          color: "bg-blue-100 text-blue-700",
        },
        {
          type: "Kịch bản tích cực",
          growth: "+12.3%",
          probability: "30%",
          description: "Thị trường tăng trưởng mạnh, đòn bẩy phát huy tác dụng",
          color: "bg-green-100 text-green-700",
        },
        {
          type: "Kịch bản thận trọng",
          growth: "-5.2%",
          probability: "20%",
          description: "Thị trường điều chỉnh, rủi ro thua lỗ lớn do đòn bẩy",
          color: "bg-red-100 text-red-700",
        },
      ],
      keyFactors: [
        "Rủi ro rất cao do đòn bẩy, có thể mất nhiều hơn số vốn đầu tư",
        "Cần theo dõi sát sao margin call và quản lý vị thế",
        "Biến động giá lớn có thể ảnh hưởng mạnh đến lợi nhuận",
        "Không nên đầu tư quá nhiều vào phái sinh",
      ],
    },
    "chung-chi-quy-etf": {
      prediction: [
        { period: "Hiện tại", actual: 1.38, predicted: 1.38 },
        { period: "1 tháng", actual: null, predicted: 1.42 },
        { period: "3 tháng", actual: null, predicted: 1.48 },
        { period: "6 tháng", actual: null, predicted: 1.56 },
        { period: "12 tháng", actual: null, predicted: 1.68 },
      ],
      scenarios: [
        {
          type: "Kịch bản cơ sở",
          growth: "+12.5%",
          probability: "65%",
          description: "Dựa trên xu hướng hiện tại và phân tích kỹ thuật",
          color: "bg-blue-100 text-blue-700",
        },
        {
          type: "Kịch bản tích cực",
          growth: "+18.3%",
          probability: "25%",
          description: "Thị trường tiếp tục tăng trưởng mạnh, ETF phát huy tốt",
          color: "bg-green-100 text-green-700",
        },
        {
          type: "Kịch bản thận trọng",
          growth: "+6.2%",
          probability: "10%",
          description: "Thị trường điều chỉnh, ETF vẫn duy trì tăng trưởng",
          color: "bg-yellow-100 text-yellow-700",
        },
      ],
      keyFactors: [
        "ETF phụ thuộc vào hiệu suất của chỉ số cơ sở",
        "Chi phí quản lý thấp hỗ trợ lợi nhuận dài hạn",
        "Thanh khoản tốt tạo điều kiện cho ETF",
        "Có thể tăng tỷ trọng để đa dạng hóa danh mục",
      ],
    },
    "tai-san-so": {
      prediction: [
        { period: "Hiện tại", actual: 0.45, predicted: 0.45 },
        { period: "1 tháng", actual: null, predicted: 0.48 },
        { period: "3 tháng", actual: null, predicted: 0.52 },
        { period: "6 tháng", actual: null, predicted: 0.58 },
        { period: "12 tháng", actual: null, predicted: 0.65 },
      ],
      scenarios: [
        {
          type: "Kịch bản cơ sở",
          growth: "+25.5%",
          probability: "40%",
          description: "Dựa trên xu hướng hiện tại, biến động cao",
          color: "bg-blue-100 text-blue-700",
        },
        {
          type: "Kịch bản tích cực",
          growth: "+45.3%",
          probability: "30%",
          description: "Thị trường crypto tăng trưởng mạnh, Bitcoin và Ethereum tăng giá",
          color: "bg-green-100 text-green-700",
        },
        {
          type: "Kịch bản thận trọng",
          growth: "-15.2%",
          probability: "30%",
          description: "Thị trường điều chỉnh mạnh, biến động giá lớn",
          color: "bg-red-100 text-red-700",
        },
      ],
      keyFactors: [
        "Rủi ro rất cao, biến động giá cực lớn",
        "Có thể mất toàn bộ vốn đầu tư",
        "Cần lưu trữ an toàn trong ví lạnh",
        "Rủi ro pháp lý từ quy định về crypto",
      ],
    },
    vang: {
      prediction: [
        { period: "Hiện tại", actual: 0.1, predicted: 0.1 },
        { period: "1 tháng", actual: null, predicted: 0.101 },
        { period: "3 tháng", actual: null, predicted: 0.103 },
        { period: "6 tháng", actual: null, predicted: 0.106 },
        { period: "12 tháng", actual: null, predicted: 0.11 },
      ],
      scenarios: [
        {
          type: "Kịch bản cơ sở",
          growth: "+5.2%",
          probability: "70%",
          description: "Vàng duy trì giá trị ổn định, phòng ngừa lạm phát",
          color: "bg-blue-100 text-blue-700",
        },
        {
          type: "Kịch bản tích cực",
          growth: "+8.5%",
          probability: "20%",
          description: "Lạm phát tăng, vàng tăng giá mạnh",
          color: "bg-green-100 text-green-700",
        },
        {
          type: "Kịch bản thận trọng",
          growth: "+2.2%",
          probability: "10%",
          description: "Vàng duy trì giá trị ổn định, tăng trưởng chậm",
          color: "bg-yellow-100 text-yellow-700",
        },
      ],
      keyFactors: [
        "Vàng là tài sản an toàn, phòng ngừa lạm phát tốt",
        "Rủi ro thấp, phù hợp với mục tiêu bảo toàn vốn",
        "Có thể tăng tỷ trọng để đa dạng hóa danh mục",
        "Thanh khoản tốt, dễ dàng mua bán",
      ],
    },
  };

  return (
    dataMap[assetType] || {
      prediction: defaultPrediction,
      scenarios: defaultScenarios,
      keyFactors: defaultKeyFactors,
    }
  );
};

export default function AssetTypeAIGrowthPrediction({ assetType }: { assetType: string }) {
  const { prediction, scenarios, keyFactors } = getPredictionData(assetType);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span>Dự đoán tăng trưởng AI</span>
          </div>
          <div className="text-xs text-slate-400">Dự báo giá trị loại tài sản 12 tháng tới</div>
        </div>
      </div>

      {/* Biểu đồ dự đoán */}
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={prediction} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#64748b" }} />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                fontSize: "11px",
              }}
              formatter={(value: number) => `₫${value?.toFixed(2)} Tỷ`}
            />
            <ReferenceLine
              y={prediction[0]?.actual || 0}
              stroke="#94a3b8"
              strokeDasharray="2 2"
              label="Hiện tại"
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 4 }}
              name="Thực tế"
            />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#22c55e"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "#22c55e", r: 4 }}
              name="Dự đoán"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Các kịch bản */}
      {scenarios.length > 0 && (
        <div className="mt-4 flex flex-col gap-2">
          {scenarios.map((scenario, index) => (
            <div
              key={index}
              className="flex items-start justify-between gap-2 p-2 bg-gray-50 border border-gray-100 rounded-lg"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold">{scenario.type}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${scenario.color}`}>
                    {scenario.growth}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">{scenario.description}</div>
              </div>
              <span className="text-[10px] text-slate-500 font-medium">Xác suất: {scenario.probability}</span>
            </div>
          ))}
        </div>
      )}

      {/* Các yếu tố ảnh hưởng */}
      {keyFactors.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="text-xs font-semibold mb-2">Các yếu tố ảnh hưởng:</div>
          <div className="flex flex-col gap-1.5">
            {keyFactors.map((factor, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-[10px] text-slate-400 mt-0.5">•</span>
                <span className="text-[11px] text-slate-600">{factor}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-[10px] text-slate-400 flex items-center gap-1">
          <Bot className="w-3 h-3" />
          <span>
            Dự đoán dựa trên mô hình AI phân tích xu hướng lịch sử, chỉ số kỹ thuật và dữ liệu thị trường
          </span>
        </div>
      </div>
    </div>
  );
}
