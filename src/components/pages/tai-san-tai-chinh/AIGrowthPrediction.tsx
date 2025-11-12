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

export default function AIGrowthPrediction() {
  const predictionData = [
    { period: "Hiện tại", actual: 6.2, predicted: 6.2 },
    { period: "1 tháng", actual: null, predicted: 6.4 },
    { period: "3 tháng", actual: null, predicted: 6.7 },
    { period: "6 tháng", actual: null, predicted: 7.1 },
    { period: "12 tháng", actual: null, predicted: 7.8 },
  ];

  const scenarios = [
    {
      type: "Kịch bản cơ sở",
      growth: "+8.5%",
      probability: "60%",
      description: "Dựa trên xu hướng hiện tại và phân tích kỹ thuật",
      color: "bg-blue-100 text-blue-700",
    },
    {
      type: "Kịch bản tích cực",
      growth: "+12.3%",
      probability: "25%",
      description: "Thị trường tiếp tục tăng trưởng mạnh, lãi suất ổn định",
      color: "bg-green-100 text-green-700",
    },
    {
      type: "Kịch bản thận trọng",
      growth: "+4.2%",
      probability: "15%",
      description: "Thị trường điều chỉnh, biến động tăng",
      color: "bg-yellow-100 text-yellow-700",
    },
  ];

  const keyFactors = [
    "Xu hướng thị trường tích cực trong ngắn hạn",
    "Lãi suất ổn định hỗ trợ trái phiếu",
    "Thanh khoản tốt tạo điều kiện cho cổ phiếu",
    "Rủi ro từ biến động tỷ giá và lạm phát",
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span>Dự đoán tăng trưởng AI</span>
          </div>
          <div className="text-xs text-slate-400">Dự báo giá trị danh mục 12 tháng tới</div>
        </div>
      </div>

      {/* Biểu đồ dự đoán */}
      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={predictionData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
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
              formatter={(value: number) => `₫${value?.toFixed(1)} Tỷ`}
            />
            <ReferenceLine y={6.2} stroke="#94a3b8" strokeDasharray="2 2" label="Hiện tại" />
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

      {/* Các yếu tố ảnh hưởng */}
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
