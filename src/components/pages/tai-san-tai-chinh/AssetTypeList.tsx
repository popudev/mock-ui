"use client";

const getAssetList = (assetType: string) => {
  const defaultList: Array<{
    name: string;
    code: string;
    quantity: string;
    cost: string;
    currentValue: string;
    return: string;
    status: "profit" | "loss";
  }> = [];

  const dataMap: Record<string, typeof defaultList> = {
    "co-phieu": [
      {
        name: "Cổ phiếu VN30",
        code: "VN30",
        quantity: "1,500 cổ",
        cost: "₫2,500,000,000",
        currentValue: "₫2,850,000,000",
        return: "+14.0%",
        status: "profit",
      },
      {
        name: "Cổ phiếu VIC",
        code: "VIC",
        quantity: "800 cổ",
        cost: "₫1,200,000,000",
        currentValue: "₫1,320,000,000",
        return: "+10.0%",
        status: "profit",
      },
      {
        name: "Cổ phiếu VRE",
        code: "VRE",
        quantity: "1,200 cổ",
        cost: "₫900,000,000",
        currentValue: "₫1,080,000,000",
        return: "+20.0%",
        status: "profit",
      },
      {
        name: "Cổ phiếu VHM",
        code: "VHM",
        quantity: "600 cổ",
        cost: "₫720,000,000",
        currentValue: "₫780,000,000",
        return: "+8.3%",
        status: "profit",
      },
    ],
    "trai-phieu": [
      {
        name: "Trái phiếu Chính phủ",
        code: "TPCP-2028",
        quantity: "500 trái",
        cost: "₫1,800,000,000",
        currentValue: "₫1,850,000,000",
        return: "+2.8%",
        status: "profit",
      },
      {
        name: "Trái phiếu Doanh nghiệp",
        code: "TPDN-2027",
        quantity: "300 trái",
        cost: "₫600,000,000",
        currentValue: "₫620,000,000",
        return: "+3.3%",
        status: "profit",
      },
    ],
    "phai-sinh": [
      {
        name: "Hợp đồng tương lai VN30",
        code: "F-VN30",
        quantity: "50 hợp đồng",
        cost: "₫500,000,000",
        currentValue: "₫540,000,000",
        return: "+8.0%",
        status: "profit",
      },
      {
        name: "Quyền chọn mua",
        code: "CALL-VIC",
        quantity: "100 quyền",
        cost: "₫300,000,000",
        currentValue: "₫330,000,000",
        return: "+10.0%",
        status: "profit",
      },
    ],
    "chung-chi-quy-etf": [
      {
        name: "Quỹ ETF VN",
        code: "ETF-VN",
        quantity: "10,000 đơn vị",
        cost: "₫1,200,000,000",
        currentValue: "₫1,380,000,000",
        return: "+15.0%",
        status: "profit",
      },
      {
        name: "Quỹ ETF VN30",
        code: "ETF-VN30",
        quantity: "8,000 đơn vị",
        cost: "₫800,000,000",
        currentValue: "₫920,000,000",
        return: "+15.0%",
        status: "profit",
      },
    ],
    "tai-san-so": [
      {
        name: "Bitcoin",
        code: "BTC",
        quantity: "0.5 BTC",
        cost: "₫200,000,000",
        currentValue: "₫250,000,000",
        return: "+25.0%",
        status: "profit",
      },
      {
        name: "Ethereum",
        code: "ETH",
        quantity: "2.5 ETH",
        cost: "₫150,000,000",
        currentValue: "₫180,000,000",
        return: "+20.0%",
        status: "profit",
      },
    ],
    vang: [
      {
        name: "Vàng SJC",
        code: "SJC",
        quantity: "2.5 kg",
        cost: "₫95,000,000",
        currentValue: "₫100,000,000",
        return: "+5.2%",
        status: "profit",
      },
    ],
  };

  return dataMap[assetType] || defaultList;
};

export default function AssetTypeList({ assetType }: { assetType: string }) {
  const assets = getAssetList(assetType);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Danh sách tài sản</div>
          <div className="text-xs text-slate-400">Chi tiết các tài sản đang nắm giữ</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {assets.length > 0 ? (
          assets.map((asset, index) => (
            <div key={index} className="flex flex-col gap-2 py-3 border-b border-gray-100 last:border-b-0">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="text-xs font-semibold">{asset.name}</div>
                    <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded-full">
                      {asset.code}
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
          ))
        ) : (
          <div className="py-8 text-center text-sm text-slate-400">Chưa có tài sản nào</div>
        )}
      </div>
    </div>
  );
}
