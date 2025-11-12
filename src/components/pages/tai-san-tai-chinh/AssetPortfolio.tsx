export default function AssetPortfolio() {
  const portfolio = [
    {
      name: "Cổ phiếu VN30",
      type: "Cổ phiếu",
      quantity: "1,500 cổ",
      cost: "₫2,500,000,000",
      currentValue: "₫2,850,000,000",
      return: "+14.0%",
      status: "profit",
    },
    {
      name: "Trái phiếu Chính phủ",
      type: "Trái phiếu",
      quantity: "500 trái",
      cost: "₫1,800,000,000",
      currentValue: "₫1,850,000,000",
      return: "+2.8%",
      status: "profit",
    },
    {
      name: "Quỹ ETF VN",
      type: "Quỹ ETF",
      quantity: "10,000 đơn vị",
      cost: "₫1,200,000,000",
      currentValue: "₫1,380,000,000",
      return: "+15.0%",
      status: "profit",
    },
    {
      name: "Quỹ đầu tư mở",
      type: "Quỹ mở",
      quantity: "8,500 đơn vị",
      cost: "₫700,000,000",
      currentValue: "₫720,000,000",
      return: "+2.9%",
      status: "profit",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Danh mục đầu tư</div>
          <div className="text-xs text-slate-400">Các tài sản tài chính đang nắm giữ</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {portfolio.map((asset, index) => (
          <div key={index} className="flex flex-col gap-2 py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-xs font-semibold">{asset.name}</div>
                  <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded-full">
                    {asset.type}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">
                  {asset.quantity} • Giá gốc: {asset.cost}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold">{asset.currentValue}</div>
                <div
                  className={`text-[10px] font-medium ${
                    asset.status === "profit" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {asset.return}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
