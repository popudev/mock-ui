export default function BusinessList() {
  const businesses = [
    {
      name: "Công ty TNHH ABC",
      industry: "Sản xuất",
      ownership: "100%",
      value: "₫5,200,000,000",
      revenue: "₫8,500,000,000",
      profit: "₫1,400,000,000",
      employees: 85,
      status: "active",
    },
    {
      name: "Công ty CP XYZ",
      industry: "Thương mại",
      ownership: "65%",
      value: "₫2,100,000,000",
      revenue: "₫2,800,000,000",
      profit: "₫450,000,000",
      employees: 42,
      status: "active",
    },
    {
      name: "Công ty TNHH DEF",
      industry: "Dịch vụ",
      ownership: "100%",
      value: "₫1,200,000,000",
      revenue: "₫900,000,000",
      profit: "₫250,000,000",
      employees: 18,
      status: "active",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Danh sách doanh nghiệp</div>
          <div className="text-xs text-slate-400">Các doanh nghiệp đang sở hữu</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {businesses.map((business, index) => (
          <div key={index} className="flex flex-col gap-2 py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-xs font-semibold">{business.name}</div>
                  <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded-full">
                    {business.ownership}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">{business.industry}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold">{business.value}</div>
                <div className="text-[10px] text-slate-400">{business.employees} nhân viên</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-400">Doanh thu: </span>
                <span className="font-medium">{business.revenue}</span>
              </div>
              <div>
                <span className="text-slate-400">Lợi nhuận: </span>
                <span className="font-medium text-green-600">{business.profit}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
