export default function DebtPayableList() {
  const debts = [
    {
      title: "Vay mua nhà",
      lender: "Ngân hàng ACB",
      amount: "₫1,200,000,000",
      interestRate: "9.2%",
      dueDate: "12/2028",
      monthlyPayment: "₫12,500,000",
      status: "active",
    },
    {
      title: "Vay SXKD",
      lender: "Ngân hàng VCB",
      amount: "₫250,000,000",
      interestRate: "8.5%",
      dueDate: "03/2026",
      monthlyPayment: "₫5,200,000",
      status: "active",
    },
    {
      title: "Thẻ tín dụng",
      lender: "VPBank",
      amount: "₫18,000,000",
      interestRate: "18%",
      dueDate: "25/11/2025",
      monthlyPayment: "₫18,000,000",
      status: "urgent",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Nợ phải trả</div>
          <div className="text-xs text-slate-400">Các khoản nợ cần thanh toán</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {debts.map((debt, index) => (
          <div key={index} className="flex flex-col gap-1 py-2.5 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-xs font-medium">{debt.title}</div>
                  {debt.status === "urgent" && (
                    <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-[10px] rounded-full">
                      Cần trả
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{debt.lender}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold">{debt.amount}</div>
                <div className="text-[10px] text-slate-400">LS: {debt.interestRate}</div>
              </div>
            </div>
            <div className="flex justify-between items-center mt-1">
              <div className="text-[11px] text-slate-400">
                Đáo hạn: {debt.dueDate} • Trả hàng tháng: {debt.monthlyPayment}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
