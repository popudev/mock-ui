"use client";

const getTransactions = (assetType: string) => {
  const defaultList: Array<{
    date: string;
    type: "buy" | "sell" | "dividend" | "interest";
    asset: string;
    quantity: string;
    amount: string;
  }> = [];

  const dataMap: Record<string, typeof defaultList> = {
    "co-phieu": [
      {
        date: "15/11/2025",
        type: "buy",
        asset: "Cổ phiếu VN30",
        quantity: "+200 cổ",
        amount: "₫380,000,000",
      },
      {
        date: "10/11/2025",
        type: "dividend",
        asset: "Cổ phiếu VIC",
        quantity: "Cổ tức",
        amount: "₫15,000,000",
      },
      {
        date: "05/11/2025",
        type: "sell",
        asset: "Cổ phiếu VRE",
        quantity: "-100 cổ",
        amount: "₫90,000,000",
      },
      {
        date: "01/11/2025",
        type: "buy",
        asset: "Cổ phiếu VHM",
        quantity: "+150 cổ",
        amount: "₫180,000,000",
      },
    ],
    "trai-phieu": [
      {
        date: "10/11/2025",
        type: "interest",
        asset: "Trái phiếu Chính phủ",
        quantity: "Lãi suất",
        amount: "₫12,000,000",
      },
      {
        date: "01/11/2025",
        type: "buy",
        asset: "Trái phiếu Doanh nghiệp",
        quantity: "+100 trái",
        amount: "₫200,000,000",
      },
      {
        date: "25/10/2025",
        type: "interest",
        asset: "Trái phiếu Chính phủ",
        quantity: "Lãi suất",
        amount: "₫12,000,000",
      },
    ],
    "phai-sinh": [
      {
        date: "12/11/2025",
        type: "buy",
        asset: "Hợp đồng tương lai VN30",
        quantity: "+10 hợp đồng",
        amount: "₫100,000,000",
      },
      {
        date: "05/11/2025",
        type: "sell",
        asset: "Quyền chọn mua",
        quantity: "-20 quyền",
        amount: "₫60,000,000",
      },
    ],
    "chung-chi-quy-etf": [
      {
        date: "10/11/2025",
        type: "sell",
        asset: "Quỹ ETF VN",
        quantity: "-500 đơn vị",
        amount: "₫65,000,000",
      },
      {
        date: "01/11/2025",
        type: "buy",
        asset: "Quỹ ETF VN30",
        quantity: "+1,000 đơn vị",
        amount: "₫115,000,000",
      },
    ],
    "tai-san-so": [
      {
        date: "15/11/2025",
        type: "buy",
        asset: "Bitcoin",
        quantity: "+0.1 BTC",
        amount: "₫50,000,000",
      },
      {
        date: "08/11/2025",
        type: "sell",
        asset: "Ethereum",
        quantity: "-0.5 ETH",
        amount: "₫36,000,000",
      },
    ],
    vang: [
      {
        date: "10/11/2025",
        type: "buy",
        asset: "Vàng SJC",
        quantity: "+0.5 kg",
        amount: "₫20,000,000",
      },
    ],
  };

  return dataMap[assetType] || defaultList;
};

export default function AssetTypeTransactions({ assetType }: { assetType: string }) {
  const transactions = getTransactions(assetType);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "buy":
        return "bg-blue-100 text-blue-600";
      case "sell":
        return "bg-red-100 text-red-600";
      case "dividend":
        return "bg-green-100 text-green-600";
      case "interest":
        return "bg-purple-100 text-purple-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "buy":
        return "Mua";
      case "sell":
        return "Bán";
      case "dividend":
        return "Cổ tức";
      case "interest":
        return "Lãi suất";
      default:
        return type;
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Lịch sử giao dịch</div>
          <div className="text-xs text-slate-400">Các giao dịch gần đây</div>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        {transactions.length > 0 ? (
          transactions.map((transaction, index) => (
            <div key={index} className="flex flex-col gap-1 py-2.5 border-b border-gray-100 last:border-b-0">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${getTypeColor(transaction.type)}`}>
                      {getTypeLabel(transaction.type)}
                    </span>
                    <span className="text-xs font-medium">{transaction.asset}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {transaction.date} • {transaction.quantity}
                  </div>
                </div>
                <div
                  className={`text-xs font-semibold ${
                    transaction.type === "sell" ||
                    transaction.type === "dividend" ||
                    transaction.type === "interest"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {transaction.type === "sell" ||
                  transaction.type === "dividend" ||
                  transaction.type === "interest"
                    ? "+"
                    : "-"}
                  {transaction.amount}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-sm text-slate-400">Chưa có giao dịch nào</div>
        )}
      </div>
    </div>
  );
}
