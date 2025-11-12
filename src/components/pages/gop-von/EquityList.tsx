export default function EquityList() {
  const equities = [
    {
      company: "Công ty CP Công nghệ ABC",
      investment: "₫1,500,000,000",
      currentValue: "₫1,850,000,000",
      ownership: "15%",
      dividend: "₫120,000,000",
      return: "+23.3%",
      status: "active",
    },
    {
      company: "Công ty CP Thương mại XYZ",
      investment: "₫800,000,000",
      currentValue: "₫950,000,000",
      ownership: "12%",
      dividend: "₫65,000,000",
      return: "+18.8%",
      status: "active",
    },
    {
      company: "Công ty CP Sản xuất DEF",
      investment: "₫1,200,000,000",
      currentValue: "₫1,380,000,000",
      ownership: "20%",
      dividend: "₫95,000,000",
      return: "+15.0%",
      status: "active",
    },
    {
      company: "Công ty CP Dịch vụ GHI",
      investment: "₫300,000,000",
      currentValue: "₫320,000,000",
      ownership: "8%",
      dividend: "₫0",
      return: "+6.7%",
      status: "growth",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Danh sách góp vốn</div>
          <div className="text-xs text-slate-400">Các khoản đầu tư cổ phần</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {equities.map((equity, index) => (
          <div key={index} className="flex flex-col gap-2 py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-xs font-semibold">{equity.company}</div>
                  <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded-full">
                    {equity.ownership}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Vốn gốc: {equity.investment} • Giá trị hiện tại: {equity.currentValue}
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`text-xs font-semibold ${
                    equity.return.startsWith("+") ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {equity.return}
                </div>
                {equity.dividend !== "₫0" && (
                  <div className="text-[10px] text-slate-400">Cổ tức: {equity.dividend}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
