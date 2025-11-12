export default function Recommendations() {
  const recommendations = [
    {
      title: "Mua thêm FPT nếu giá < 90k",
      meta: "Độ ưu tiên: Cao • Rủi ro: Thấp",
    },
    {
      title: "Giữ MWG trong 3 tháng tới",
      meta: "Độ ưu tiên: Trung bình",
    },
    {
      title: "Xem xét thoái vốn dự án BĐS X",
      meta: "Độ ưu tiên: Cao • Lợi nhuận thấp",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Khuyến nghị đầu tư</div>
          <div className="text-xs text-slate-400">Từ mô hình đánh giá nội bộ</div>
        </div>
      </div>
      {recommendations.map((rec, index) => (
        <div key={index} className="py-1.5 border-b border-gray-100 last:border-b-0">
          <div className="text-xs">{rec.title}</div>
          <div className="text-[11px] text-slate-400">{rec.meta}</div>
        </div>
      ))}
    </div>
  );
}
