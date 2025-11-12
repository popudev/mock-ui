export default function RiskAssessment() {
  const assessments = [
    {
      title: "Rủi ro chung: 3.2 / 5",
      meta: "Thị trường biến động nhẹ",
    },
    {
      title: "Dự báo tăng trưởng 6 tháng: +8.5%",
      meta: "Dựa trên lịch sử & phân bổ",
    },
    {
      title: "Tài sản rủi ro cao: SSI, NVL",
      meta: "Khuyến nghị giảm tỷ trọng",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Đánh giá rủi ro & Dự đoán tăng trưởng</div>
          <div className="text-xs text-slate-400">Mức chấp nhận rủi ro: Trung bình</div>
        </div>
      </div>
      {assessments.map((assessment, index) => (
        <div key={index} className="py-1.5 border-b border-gray-100 last:border-b-0">
          <div className="text-xs">{assessment.title}</div>
          <div className="text-[11px] text-slate-400">{assessment.meta}</div>
        </div>
      ))}
    </div>
  );
}
