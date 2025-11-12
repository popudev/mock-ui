export default function RealEstateIncome() {
  const incomeData = [
    {
      property: "Biệt thự Quận 2",
      monthlyRent: "₫45,000,000",
      annualRent: "₫540,000,000",
      occupancy: "100%",
      yield: "4.8%",
    },
    {
      property: "Căn hộ chung cư Q1",
      monthlyRent: "₫18,000,000",
      annualRent: "₫216,000,000",
      occupancy: "100%",
      yield: "6.8%",
    },
    {
      property: "Nhà phố mặt tiền Q7",
      monthlyRent: "₫0",
      annualRent: "₫0",
      occupancy: "0%",
      yield: "0%",
    },
    {
      property: "Đất nền Long An",
      monthlyRent: "₫0",
      annualRent: "₫0",
      occupancy: "0%",
      yield: "0%",
    },
  ];

  const totalMonthly = incomeData.reduce((sum, item) => {
    const value = parseInt(item.monthlyRent.replace(/[₫,]/g, "")) || 0;
    return sum + value;
  }, 0);

  const totalAnnual = incomeData.reduce((sum, item) => {
    const value = parseInt(item.annualRent.replace(/[₫,]/g, "")) || 0;
    return sum + value;
  }, 0);

  const formatCurrency = (value: number) => {
    return `₫${value.toLocaleString("vi-VN")}`;
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Thu nhập từ bất động sản</div>
          <div className="text-xs text-slate-400">Chi tiết cho thuê và tỷ suất sinh lời</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Bất động sản
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Thu nhập/tháng
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Thu nhập/năm
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">
              Tỷ lệ lấp đầy
            </th>
            <th className="text-right p-1.5 border-b border-gray-100 text-slate-400 font-medium">Tỷ suất</th>
          </tr>
        </thead>
        <tbody>
          {incomeData.map((item, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{item.property}</td>
              <td className="p-1.5 border-b border-gray-100 text-right">
                {item.monthlyRent !== "₫0" ? item.monthlyRent : "-"}
              </td>
              <td className="p-1.5 border-b border-gray-100 text-right">
                {item.annualRent !== "₫0" ? item.annualRent : "-"}
              </td>
              <td className="p-1.5 border-b border-gray-100 text-right">{item.occupancy}</td>
              <td className="p-1.5 border-b border-gray-100 text-right">
                {item.yield !== "0%" ? <span className="text-green-600 font-medium">{item.yield}</span> : "-"}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-blue-50/30">
            <td className="p-1.5 border-t-2 border-gray-200 font-semibold">Tổng cộng</td>
            <td className="p-1.5 border-t-2 border-gray-200 text-right font-semibold">
              {formatCurrency(totalMonthly)}
            </td>
            <td className="p-1.5 border-t-2 border-gray-200 text-right font-semibold">
              {formatCurrency(totalAnnual)}
            </td>
            <td className="p-1.5 border-t-2 border-gray-200"></td>
            <td className="p-1.5 border-t-2 border-gray-200"></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
