import ExpenseStatsGrid from "./ExpenseStatsGrid";
import ExpenseChart from "./ExpenseChart";
import ExpenseStructure from "./ExpenseStructure";
import RecentExpenseTable from "./RecentExpenseTable";
import RecurringExpenseList from "./RecurringExpenseList";

export default function ExpenseTab() {
  return (
    <>
      <ExpenseStatsGrid />
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5">
        <ExpenseChart />
        <ExpenseStructure />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RecentExpenseTable />
        <RecurringExpenseList />
      </div>
    </>
  );
}

