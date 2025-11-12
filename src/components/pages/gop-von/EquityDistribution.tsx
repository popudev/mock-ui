export default function EquityDistribution() {
  const distribution = [
    {
      company: "Công ty CP Công nghệ ABC",
      ownership: 15,
      value: "₫1,850,000,000",
      percentage: 41.1,
    },
    {
      company: "Công ty CP Sản xuất DEF",
      ownership: 20,
      value: "₫1,380,000,000",
      percentage: 30.7,
    },
    {
      company: "Công ty CP Thương mại XYZ",
      ownership: 12,
      value: "₫950,000,000",
      percentage: 21.1,
    },
    {
      company: "Công ty CP Dịch vụ GHI",
      ownership: 8,
      value: "₫320,000,000",
      percentage: 7.1,
    },
  ];

  const colors = ["bg-blue-500", "bg-green-500", "bg-orange-500", "bg-purple-500"];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Phân bổ cổ phần</div>
          <div className="text-xs text-slate-400">Tỷ trọng giá trị theo công ty</div>
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-4">
        {distribution.map((item, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${colors[index]}`} />
                <span className="text-xs font-medium">{item.company}</span>
                <span className="text-[11px] text-slate-400">({item.ownership}%)</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold">{item.value}</span>
                <span className="text-[11px] text-slate-400 ml-2">{item.percentage}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${colors[index]}`} style={{ width: `${item.percentage}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="text-[11px] text-slate-400">
          <strong>Tổng giá trị:</strong> ₫4,500,000,000
        </div>
      </div>
    </div>
  );
}
