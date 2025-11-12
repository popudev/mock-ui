export default function RecentIncomeTable() {
  const transactions = [
    { date: "05/11/2025", source: "Lương tháng 11", type: "Lương", amount: "₫65,000,000" },
    { date: "06/11/2025", source: "Cho thuê căn hộ Q2", type: "Cho thuê", amount: "₫15,000,000" },
    { date: "07/11/2025", source: "Doanh thu bán hàng", type: "Kinh doanh", amount: "₫12,500,000" },
    { date: "09/11/2025", source: "Cổ tức FPT", type: "Đầu tư", amount: "₫4,200,000" },
    { date: "10/11/2025", source: "Thu nhập khác", type: "Khác", amount: "₫3,200,000" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Thu nhập gần đây</div>
          <div className="text-xs text-slate-400">5 giao dịch thu nhập mới nhất</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Ngày</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Nguồn thu</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Loại</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Số tiền</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{tx.date}</td>
              <td className="p-1.5 border-b border-gray-100">{tx.source}</td>
              <td className="p-1.5 border-b border-gray-100">{tx.type}</td>
              <td className="p-1.5 border-b border-gray-100">{tx.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

