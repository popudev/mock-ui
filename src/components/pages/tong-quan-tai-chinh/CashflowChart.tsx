export default function CashflowChart() {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Dòng tiền tháng</div>
          <div className="text-xs text-slate-400">Thu nhập - Chi tiêu (6 kỳ gần nhất)</div>
        </div>
        <div className="text-xs text-blue-500 cursor-pointer">Xem chi tiết</div>
      </div>
      <div className="bg-gradient-to-b from-white to-gray-50 border border-gray-200 rounded-lg h-[170px] relative overflow-hidden">
        {/* Income bars */}
        <div className="absolute bottom-0 left-5 w-[30px] h-[110px] bg-gradient-to-t from-blue-500 to-blue-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[100px] w-[30px] h-[120px] bg-gradient-to-t from-blue-500 to-blue-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[180px] w-[30px] h-[100px] bg-gradient-to-t from-blue-500 to-blue-100 rounded-t-lg"></div>
        {/* Expense bars */}
        <div className="absolute bottom-0 left-[60px] w-[30px] h-[140px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[140px] w-[30px] h-[150px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[220px] w-[30px] h-[135px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
      </div>
      <div className="flex gap-1.5 items-center text-[11px] text-slate-400">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
        <span>Thu nhập</span>
        <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block ml-3"></span>
        <span>Chi tiêu</span>
      </div>
    </div>
  );
}
