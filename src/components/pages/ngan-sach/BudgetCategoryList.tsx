export default function BudgetCategoryList() {
  const categories = [
    {
      name: "Sinh hoạt",
      budget: "₫25,000,000",
      spent: "₫21,000,000",
      percent: 84,
      status: "good",
    },
    {
      name: "Giáo dục",
      budget: "₫10,000,000",
      spent: "₫8,500,000",
      percent: 85,
      status: "good",
    },
    {
      name: "Đầu tư định kỳ",
      budget: "₫15,000,000",
      spent: "₫15,000,000",
      percent: 100,
      status: "warning",
    },
    {
      name: "Giải trí",
      budget: "₫5,000,000",
      spent: "₫6,200,000",
      percent: 124,
      status: "danger",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-500";
      case "warning":
        return "bg-orange-500";
      case "danger":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm">
      <div className="flex justify-between items-center mb-2.5">
        <div>
          <div className="text-sm font-semibold">Hạng mục ngân sách</div>
          <div className="text-xs text-slate-400">Chi tiết theo danh mục</div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {categories.map((category, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium">{category.name}</span>
              <span className="text-xs font-semibold">
                {category.spent} / {category.budget}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getStatusColor(category.status)}`}
                  style={{ width: `${Math.min(category.percent, 100)}%` }}
                />
              </div>
              <span
                className={`text-[11px] font-medium ${
                  category.percent > 100 ? "text-red-500" : "text-slate-600"
                }`}
              >
                {category.percent}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
