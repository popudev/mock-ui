export default function BusinessFinancials() {
  const financials = [
    {
      business: "Công ty TNHH ABC",
      revenue: "₫8,500,000,000",
      cost: "₫6,200,000,000",
      profit: "₫2,300,000,000",
      margin: "27.1%",
      growth: "+18.5%",
    },
    {
      business: "Công ty CP XYZ",
      revenue: "₫2,800,000,000",
      cost: "₫2,100,000,000",
      profit: "₫700,000,000",
      margin: "25.0%",
      growth: "+12.3%",
    },
    {
      business: "Công ty TNHH DEF",
      revenue: "₫900,000,000",
      cost: "₫580,000,000",
      profit: "₫320,000,000",
      margin: "35.6%",
      growth: "+8.7%",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Tài chính doanh nghiệp</div>
          <div className="text-xs text-slate-400">Báo cáo tài chính năm 2025</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Doanh nghiệp
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Doanh thu
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">Chi phí</th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Lợi nhuận
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Biên lợi nhuận
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Tăng trưởng
            </th>
          </tr>
        </thead>
        <tbody>
          {financials.map((item, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{item.business}</td>
              <td className="p-1.5 border-b border-gray-100 text-right">{item.revenue}</td>
              <td className="p-1.5 border-b border-gray-100 text-right">{item.cost}</td>
              <td className="p-1.5 border-b border-gray-100 text-right text-green-600 font-medium">
                {item.profit}
              </td>
              <td className="p-1.5 border-b border-gray-100 text-right">{item.margin}</td>
              <td className="p-1.5 border-b border-gray-100 text-right">
                <span className="text-green-600 font-medium">{item.growth}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
