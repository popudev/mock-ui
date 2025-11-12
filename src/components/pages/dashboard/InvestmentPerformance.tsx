export default function InvestmentPerformance() {
  const performances = [
    { asset: "FPT", type: "Cổ phiếu", profit: "+12.4%", isPositive: true },
    { asset: "MWG", type: "Cổ phiếu", profit: "+5.1%", isPositive: true },
    { asset: "Condotel Q2", type: "BĐS", profit: "Giữ", isPositive: null },
    { asset: "Cty TM ABC", type: "Góp vốn", profit: "-2.3%", isPositive: false },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Hiệu suất đầu tư</div>
          <div className="text-xs text-slate-400">Cổ phiếu, trái phiếu, góp vốn</div>
        </div>
      </div>
      <table className="w-full border-separate border-spacing-0 text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Tài sản</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Loại</th>
            <th className="text-left p-1.5 border-b border-gray-100 text-slate-400 font-medium">Lợi nhuận</th>
          </tr>
        </thead>
        <tbody>
          {performances.map((perf, index) => (
            <tr key={index} className="hover:bg-blue-50/30">
              <td className="p-1.5 border-b border-gray-100">{perf.asset}</td>
              <td className="p-1.5 border-b border-gray-100">{perf.type}</td>
              <td
                className={`p-1.5 border-b border-gray-100 ${
                  perf.isPositive === true
                    ? "text-green-500"
                    : perf.isPositive === false
                    ? "text-red-500"
                    : ""
                }`}
              >
                {perf.profit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
