import IncomeStatsGrid from "./IncomeStatsGrid";
import IncomeChart from "./IncomeChart";
import IncomeStructure from "./IncomeStructure";
import RecentIncomeTable from "./RecentIncomeTable";
import RecurringIncomeList from "./RecurringIncomeList";

export default function IncomeTab() {
  return (
    <>
      <IncomeStatsGrid />
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5">
        <IncomeChart />
        <IncomeStructure />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RecentIncomeTable />
        <RecurringIncomeList />
      </div>
    </>
  );
}

