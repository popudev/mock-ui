export default function RecentExpenseTable() {
  const transactions = [
    { date: "10/11/2025", category: "Siêu thị cuối tuần", group: "Sinh hoạt", amount: "₫2,350,000" },
    { date: "09/11/2025", category: "Học phí tháng", group: "Giáo dục", amount: "₫4,500,000" },
    { date: "08/11/2025", category: "Trả góp căn hộ", group: "Nợ / vay", amount: "₫12,000,000" },
    { date: "07/11/2025", category: "Đổ xăng, phí cầu đường", group: "Di chuyển", amount: "₫650,000" },
    { date: "06/11/2025", category: "Đi ăn với khách hàng", group: "Giải trí", amount: "₫1,200,000" },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Chi tiêu gần đây</div>
          <div className="text-xs text-slate-400">Các khoản vừa ghi nhận</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Ngày</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Hạng mục</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Nhóm</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Số tiền</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{tx.date}</td>
              <td className="p-1.5 border-b border-gray-100">{tx.category}</td>
              <td className="p-1.5 border-b border-gray-100">{tx.group}</td>
              <td className="p-1.5 border-b border-gray-100">{tx.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

