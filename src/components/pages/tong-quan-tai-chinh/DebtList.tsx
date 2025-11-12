export default function DebtList() {
  const debts = [
    {
      title: "Vay mua nhà",
      meta: "Đáo hạn: 12/2028 • Lãi suất: 9.2%",
      amount: "₫1,200,000,000",
    },
    {
      title: "Vay SXKD",
      meta: "Đến hạn: 03/2026",
      amount: "₫250,000,000",
    },
    {
      title: "Thẻ tín dụng",
      meta: "Thanh toán: 25/11/2025",
      amount: "₫18,000,000",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Công nợ phải trả</div>
          <div className="text-xs text-slate-400">Ưu tiên trả đúng hạn</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {debts.map((debt, index) => (
          <div
            key={index}
            className="flex justify-between gap-2.5 py-1.5 border-b border-gray-100 last:border-b-0"
          >
            <div>
              <div className="text-xs font-medium">{debt.title}</div>
              <div className="text-[11px] text-slate-400">{debt.meta}</div>
            </div>
            <div className="text-xs font-semibold whitespace-nowrap">{debt.amount}</div>
          </div>
        ))}
      </div>
      <div className="mt-2 text-[11px] text-slate-400">
        Gợi ý: dùng dòng tiền ròng tháng này để trả bớt nợ ngắn hạn.
      </div>
    </div>
  );
}
