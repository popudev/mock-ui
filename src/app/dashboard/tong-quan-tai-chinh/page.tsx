import FinanceStatsGrid from "@/components/pages/tong-quan-tai-chinh/FinanceStatsGrid";
import CashflowChart from "@/components/pages/tong-quan-tai-chinh/CashflowChart";
import ExpenseStructure from "@/components/pages/tong-quan-tai-chinh/ExpenseStructure";
import BudgetTable from "@/components/pages/tong-quan-tai-chinh/BudgetTable";
import DebtList from "@/components/pages/tong-quan-tai-chinh/DebtList";

export default function TongQuanTaiChinhPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Quick stats */}
      <FinanceStatsGrid />

      {/* Main grid: 2 cột */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5">
        <CashflowChart />
        <ExpenseStructure />
      </div>

      {/* Bottom: ngân sách & công nợ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BudgetTable />
        <DebtList />
      </div>
    </div>
  );
}
