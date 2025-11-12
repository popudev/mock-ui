export default function ExpenseChart() {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm font-semibold">Chi tiêu 6 kỳ gần nhất</div>
          <div className="text-xs text-slate-400">Theo dõi mức đốt tiền theo tháng</div>
        </div>
        <div className="text-xs text-blue-500 cursor-pointer">Xem chi tiết</div>
      </div>
      <div className="bg-gradient-to-b from-white to-gray-50 border border-gray-200 rounded-lg h-[180px] relative overflow-hidden">
        <div className="absolute bottom-0 left-[26px] w-[30px] h-[110px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[70px] w-[30px] h-[150px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[114px] w-[30px] h-[90px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[158px] w-[30px] h-[165px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[202px] w-[30px] h-[120px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-[246px] w-[30px] h-[140px] bg-gradient-to-t from-red-500 to-red-100 rounded-t-lg"></div>
      </div>
    </div>
  );
}

