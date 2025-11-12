export default function DebtReceivableList() {
  const receivables = [
    {
      title: "Cho vay cá nhân",
      debtor: "Nguyễn Văn A",
      amount: "₫500,000,000",
      interestRate: "12%",
      dueDate: "06/2026",
      monthlyReceipt: "₫5,000,000",
      status: "active",
    },
    {
      title: "Ứng trước hợp đồng",
      debtor: "Công ty ABC",
      amount: "₫200,000,000",
      interestRate: "0%",
      dueDate: "12/2025",
      monthlyReceipt: "₫0",
      status: "pending",
    },
    {
      title: "Cho vay ngắn hạn",
      debtor: "Công ty XYZ",
      amount: "₫150,000,000",
      interestRate: "10%",
      dueDate: "02/2026",
      monthlyReceipt: "₫1,500,000",
      status: "active",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Nợ phải thu</div>
          <div className="text-xs text-slate-400">Các khoản nợ được thu về</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {receivables.map((receivable, index) => (
          <div key={index} className="flex flex-col gap-1 py-2.5 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-xs font-medium">{receivable.title}</div>
                  {receivable.status === "pending" && (
                    <span className="px-1.5 py-0.5 bg-orange-100 text-orange-600 text-[10px] rounded-full">
                      Chờ thu
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{receivable.debtor}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-green-600">{receivable.amount}</div>
                {receivable.interestRate !== "0%" && (
                  <div className="text-[10px] text-slate-400">LS: {receivable.interestRate}</div>
                )}
              </div>
            </div>
            <div className="flex justify-between items-center mt-1">
              <div className="text-[11px] text-slate-400">
                Đến hạn: {receivable.dueDate}
                {receivable.monthlyReceipt !== "₫0" && ` • Thu hàng tháng: ${receivable.monthlyReceipt}`}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
