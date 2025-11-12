export default function RealEstateList() {
  const properties = [
    {
      name: "Biệt thự Quận 2",
      location: "TP. Hồ Chí Minh",
      type: "Nhà ở",
      purchasePrice: "₫8,500,000,000",
      currentValue: "₫11,200,000,000",
      area: "350 m²",
      status: "Đang cho thuê",
      rentalIncome: "₫45,000,000/tháng",
      return: "+31.8%",
    },
    {
      name: "Căn hộ chung cư",
      location: "Quận 1, TP.HCM",
      type: "Chung cư",
      purchasePrice: "₫2,800,000,000",
      currentValue: "₫3,200,000,000",
      area: "85 m²",
      status: "Đang cho thuê",
      rentalIncome: "₫18,000,000/tháng",
      return: "+14.3%",
    },
    {
      name: "Đất nền dự án",
      location: "Long An",
      type: "Đất nền",
      purchasePrice: "₫1,200,000,000",
      currentValue: "₫1,400,000,000",
      area: "150 m²",
      status: "Chưa phát triển",
      rentalIncome: "₫0",
      return: "+16.7%",
    },
    {
      name: "Nhà phố mặt tiền",
      location: "Quận 7, TP.HCM",
      type: "Nhà phố",
      purchasePrice: "₫0",
      currentValue: "₫0",
      area: "0 m²",
      status: "Đang sử dụng",
      rentalIncome: "₫0",
      return: "0%",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Danh sách bất động sản</div>
          <div className="text-xs text-slate-400">Các tài sản bất động sản đang sở hữu</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {properties.map((property, index) => (
          <div key={index} className="flex flex-col gap-2 py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-xs font-semibold">{property.name}</div>
                  <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded-full">
                    {property.type}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mb-1">{property.location}</div>
                <div className="text-[11px] text-slate-500">
                  Diện tích: {property.area} • {property.status}
                </div>
                {property.rentalIncome !== "₫0" && (
                  <div className="text-[11px] text-green-600 mt-1">Thu nhập: {property.rentalIncome}</div>
                )}
              </div>
              <div className="text-right">
                {property.currentValue !== "₫0" && (
                  <>
                    <div className="text-xs font-semibold">{property.currentValue}</div>
                    {property.purchasePrice !== "₫0" && (
                      <div className="text-[10px] text-slate-400">Mua: {property.purchasePrice}</div>
                    )}
                    <div
                      className={`text-[10px] font-medium ${
                        property.return.startsWith("+") ? "text-green-600" : ""
                      }`}
                    >
                      {property.return}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
