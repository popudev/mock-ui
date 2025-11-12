export default function RecurringExpenseList() {
  const recurring = [
    { title: "Trả góp nhà", meta: "Ngày 08 hàng tháng • ₫12,000,000" },
    { title: "Học phí bé Mina", meta: "Ngày 09 hàng tháng • ₫4,500,000" },
    { title: "Tiền điện / nước / internet", meta: "Từ 01-05 hàng tháng • ~₫2,300,000" },
    { title: "Bảo hiểm gia đình", meta: "Theo quý • ₫6,500,000" },
    { title: "Thuê kho BĐS", meta: "Tháng • ₫1,800,000" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Chi phí cố định / định kỳ</div>
          <div className="text-xs text-slate-400">Cần thanh toán đúng hạn</div>
        </div>
      </div>
      {recurring.map((item, index) => (
        <div key={index} className="py-1.5 border-b border-gray-100 last:border-b-0">
          <div className="text-xs font-medium">{item.title}</div>
          <div className="text-[11px] text-slate-400">{item.meta}</div>
        </div>
      ))}
    </div>
  );
}

