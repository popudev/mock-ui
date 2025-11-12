export default function RecurringIncomeList() {
  const recurring = [
    { title: "Lương công ty A", meta: "05 hàng tháng • ₫60,000,000" },
    { title: "Cho thuê căn hộ Q2", meta: "06 hàng tháng • ₫15,000,000" },
    { title: "Hoa hồng kinh doanh", meta: "10 hàng tháng • khoảng ₫8,000,000" },
    { title: "Cổ tức tự động", meta: "Theo lịch DN • hạch toán vào thu nhập đầu tư" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Nguồn thu định kỳ</div>
          <div className="text-xs text-slate-400">Các khoản sẽ về hàng tháng / quý</div>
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

